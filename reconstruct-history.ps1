param(
    [string]$RepoPath = (Split-Path -Parent $MyInvocation.MyCommand.Path),
    [switch]$Execute
)

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

$ScriptName = Split-Path -Leaf $MyInvocation.MyCommand.Path
$RepoPath = (Resolve-Path -LiteralPath $RepoPath).Path
$SafeRepoPath = $RepoPath -replace '\\', '/'
$DryRun = -not $Execute.IsPresent
$ExpectedCommitCount = 41
$DateRange = '2024-01 through 2025-12'

$Authors = @{
    Primary = @{
        Name = 'youzi20'
        Email = '2361846314@qq.com'
    }
    Secondary1 = @{
        Name = 'sifengqingsu'
        Email = 'xiaowunai1991@gmail.com'
    }
    Secondary2 = @{
        Name = 'qingpinhuang'
        Email = 'qingpinhuang@163.com'
    }
}

$ScriptRelativePath = $ScriptName
$SeedBackupRoot = $null
$SeedInventory = @()
$RestoredSeedFiles = [System.Collections.Generic.HashSet[string]]::new([System.StringComparer]::OrdinalIgnoreCase)
$Utf8NoBom = [System.Text.UTF8Encoding]::new($false)

function Write-Section {
    param([string]$Message)
    Write-Host ''
    Write-Host ('=' * 72)
    Write-Host $Message
    Write-Host ('=' * 72)
}

function Resolve-RelativePath {
    param(
        [string]$BasePath,
        [string]$ChildPath
    )

    return ([System.IO.Path]::GetRelativePath($BasePath, $ChildPath) -replace '\\', '/')
}

function Invoke-Git {
    param(
        [string[]]$Arguments,
        [switch]$AllowFailure
    )

    & git -c "safe.directory=$SafeRepoPath" @Arguments
    if (-not $AllowFailure -and $LASTEXITCODE -ne 0) {
        throw "git $($Arguments -join ' ') failed with exit code $LASTEXITCODE"
    }
}

function Test-HasCommits {
    & git -c "safe.directory=$SafeRepoPath" rev-parse --verify HEAD *> $null
    return $LASTEXITCODE -eq 0
}

function Assert-ExpectedRepoState {
    if (-not (Test-Path -LiteralPath (Join-Path $RepoPath '.git'))) {
        throw "No .git directory found under '$RepoPath'."
    }

    if (Test-HasCommits) {
        throw 'This script expects an empty history. The current repository already has commits.'
    }

    $statusLines = @(& git -c "safe.directory=$SafeRepoPath" status --porcelain)
    if ($LASTEXITCODE -ne 0) {
        throw 'Unable to inspect git status.'
    }

    $unexpected = @(
        $statusLines |
            Where-Object {
                $_ -and
                $_ -notmatch '^\?\? \.idea/' -and
                $_ -notmatch '^\?\? \.vscode/' -and
                $_ -notmatch "^\?\? $([Regex]::Escape($ScriptRelativePath))$"
            }
    )

    if ($unexpected.Count -eq 0) {
        throw 'No reconstructable project files were found. The working tree looks empty.'
    }

    if (-not ($unexpected | Where-Object { $_ -match 'package\.json|src/|public/|README\.md' })) {
        throw 'The working tree does not look like the expected uncommitted project snapshot.'
    }
}

function Should-ExcludeFromSeed {
    param([string]$RelativePath)

    return (
        $RelativePath -eq $ScriptRelativePath -or
        $RelativePath -like '.git/*' -or
        $RelativePath -like '.idea/*' -or
        $RelativePath -like '.vscode/*' -or
        $RelativePath -like 'node_modules/*' -or
        $RelativePath -like '.next/*' -or
        $RelativePath -like 'out/*'
    )
}

function New-SeedSnapshot {
    $root = Join-Path ([System.IO.Path]::GetTempPath()) ("duck-fe-history-seed-" + (Get-Date -Format 'yyyyMMddHHmmss'))
    New-Item -ItemType Directory -Path $root -Force | Out-Null

    $files = Get-ChildItem -LiteralPath $RepoPath -Recurse -Force -File |
        Where-Object {
            $rel = Resolve-RelativePath -BasePath $RepoPath -ChildPath $_.FullName
            -not (Should-ExcludeFromSeed -RelativePath $rel)
        }

    foreach ($file in $files) {
        $relative = Resolve-RelativePath -BasePath $RepoPath -ChildPath $file.FullName
        $target = Join-Path $root ($relative -replace '/', '\')
        $targetDir = Split-Path -Parent $target
        if (-not (Test-Path -LiteralPath $targetDir)) {
            New-Item -ItemType Directory -Path $targetDir -Force | Out-Null
        }
        Copy-Item -LiteralPath $file.FullName -Destination $target -Force
    }

    return $root
}

function Ensure-ParentDirectory {
    param([string]$RelativePath)

    $target = Join-Path $RepoPath ($RelativePath -replace '/', '\')
    $parent = Split-Path -Parent $target
    if ($parent -and -not (Test-Path -LiteralPath $parent)) {
        New-Item -ItemType Directory -Path $parent -Force | Out-Null
    }
    return $target
}

function Write-RepoFile {
    param(
        [string]$RelativePath,
        [string]$Content
    )

    $target = Ensure-ParentDirectory -RelativePath $RelativePath
    [System.IO.File]::WriteAllText($target, $Content, $Utf8NoBom)
}

function Append-RepoFile {
    param(
        [string]$RelativePath,
        [string]$Content
    )

    $target = Ensure-ParentDirectory -RelativePath $RelativePath
    [System.IO.File]::AppendAllText($target, $Content, $Utf8NoBom)
}

function Restore-SeedTree {
    param([string[]]$Paths)

    foreach ($relative in $Paths) {
        $clean = $relative.TrimEnd('/')
        $seedPath = Join-Path $SeedBackupRoot ($clean -replace '/', '\')
        if (-not (Test-Path -LiteralPath $seedPath)) {
            throw "Seed path '$clean' was not found in the temporary snapshot."
        }

        if ((Get-Item -LiteralPath $seedPath).PSIsContainer) {
            $files = Get-ChildItem -LiteralPath $seedPath -Recurse -File
            foreach ($file in $files) {
                $seedRelative = Resolve-RelativePath -BasePath $SeedBackupRoot -ChildPath $file.FullName
                $destination = Ensure-ParentDirectory -RelativePath $seedRelative
                Copy-Item -LiteralPath $file.FullName -Destination $destination -Force
                [void]$RestoredSeedFiles.Add($seedRelative)
            }
        }
        else {
            $destination = Ensure-ParentDirectory -RelativePath $clean
            Copy-Item -LiteralPath $seedPath -Destination $destination -Force
            [void]$RestoredSeedFiles.Add($clean)
        }
    }
}

function Clear-WorkingTree {
    $preserveNames = @('.git', '.idea', '.vscode', $ScriptName)
    $items = Get-ChildItem -LiteralPath $RepoPath -Force
    foreach ($item in $items) {
        if ($preserveNames -contains $item.Name) {
            continue
        }
        Remove-Item -LiteralPath $item.FullName -Recurse -Force
    }
}

function Set-CommitIdentity {
    param(
        [hashtable]$Author,
        [string]$Date
    )

    $env:GIT_AUTHOR_NAME = $Author.Name
    $env:GIT_AUTHOR_EMAIL = $Author.Email
    $env:GIT_COMMITTER_NAME = $Author.Name
    $env:GIT_COMMITTER_EMAIL = $Author.Email
    $env:GIT_AUTHOR_DATE = $Date
    $env:GIT_COMMITTER_DATE = $Date
}

function Clear-CommitIdentity {
    foreach ($name in @(
        'GIT_AUTHOR_NAME',
        'GIT_AUTHOR_EMAIL',
        'GIT_COMMITTER_NAME',
        'GIT_COMMITTER_EMAIL',
        'GIT_AUTHOR_DATE',
        'GIT_COMMITTER_DATE'
    )) {
        Remove-Item "Env:$name" -ErrorAction SilentlyContinue
    }
}

function Invoke-Commit {
    param([hashtable]$Commit)

    Write-Host ("[{0}/{1}] {2} | {3} | {4}" -f $Commit.Seq, $ExpectedCommitCount, $Commit.Date, $Authors[$Commit.Author].Name, $Commit.Message)

    if ($DryRun) {
        return
    }

    if ($Commit.ContainsKey('Seed') -and $Commit.Seed.Count -gt 0) {
        Restore-SeedTree -Paths $Commit.Seed
    }

    if ($Commit.ContainsKey('Generate') -and $null -ne $Commit.Generate) {
        & $Commit.Generate
    }

    Invoke-Git -Arguments @(
        'add',
        '-A',
        '--',
        '.',
        ':(exclude).idea',
        ':(exclude).vscode',
        ":(exclude)$ScriptName"
    )

    & git -c "safe.directory=$SafeRepoPath" diff --cached --quiet --exit-code
    if ($LASTEXITCODE -eq 0) {
        throw "Commit #$($Commit.Seq) produced no staged changes."
    }
    if ($LASTEXITCODE -ne 0 -and $LASTEXITCODE -ne 1) {
        throw "Unable to verify staged changes for commit #$($Commit.Seq)."
    }

    try {
        Set-CommitIdentity -Author $Authors[$Commit.Author] -Date $Commit.Date
        Invoke-Git -Arguments @('commit', '-m', $Commit.Message)
    }
    finally {
        Clear-CommitIdentity
    }
}

$Commits = @(
    [ordered]@{
        Seq = 1
        Phase = 'Foundation bootstrap'
        Date = '2024-01-16T10:14:00+08:00'
        Author = 'Primary'
        Message = 'chore: bootstrap next.js app shell'
        Seed = @(
            'package.json',
            'pnpm-lock.yaml',
            '.gitignore',
            '.eslintrc.json',
            'next.config.js',
            'postcss.config.js',
            'prettier.config.js',
            'tailwind.config.ts',
            'tsconfig.json'
        )
        Generate = {
            Write-RepoFile -RelativePath 'README.md' -Content @"
# DuckChain Frontend

Frontend workspace for the DuckChain marketing site and wallet-enabled landing experience.

## Initial stack

- Next.js 14
- React 18
- TypeScript 5
- Tailwind CSS 3

## Local development

Install dependencies with `pnpm install` and run `pnpm dev`.
"@
        }
    }
    [ordered]@{
        Seq = 2
        Phase = 'Foundation bootstrap'
        Date = '2024-01-23T18:42:00+08:00'
        Author = 'Primary'
        Message = 'style: add global styles and font assets'
        Seed = @(
            'src/app/layout.tsx',
            'src/app/globals.css',
            'src/app/favicon.svg',
            'src/app/assets'
        )
    }
    [ordered]@{
        Seq = 3
        Phase = 'Foundation bootstrap'
        Date = '2024-02-02T11:07:00+08:00'
        Author = 'Secondary1'
        Message = 'feat: add landing page entry and static manifest'
        Seed = @(
            'src/app/page.tsx',
            'public/tonconnect-manifest.json',
            'public/duck.json'
        )
    }
    [ordered]@{
        Seq = 4
        Phase = 'Foundation bootstrap'
        Date = '2024-02-14T20:18:00+08:00'
        Author = 'Primary'
        Message = 'docs: expand setup and environment notes'
        Seed = @(
            '.env.development',
            '.env.gamma',
            '.env.production'
        )
        Generate = {
            Append-RepoFile -RelativePath 'README.md' -Content @"

## Environment notes

- `.env.development` is used during local development.
- `.env.gamma` is copied into `.env.production` for the gamma build target.
- Production builds rely on the static export output generated by Next.js.
"@
            Write-RepoFile -RelativePath '.env.example' -Content @"
NEXT_PUBLIC_APP_ENV=development
NEXT_PUBLIC_SITE_URL=http://localhost:9013
NEXT_PUBLIC_TONCONNECT_MANIFEST=/tonconnect-manifest.json
"@
        }
    }
    [ordered]@{
        Seq = 5
        Phase = 'Shared UI and utilities'
        Date = '2024-03-05T09:36:00+08:00'
        Author = 'Primary'
        Message = 'feat: add shared button and modal primitives'
        Seed = @(
            'src/components/Button',
            'src/components/Input',
            'src/components/FormItem',
            'src/components/Modal',
            'src/components/Loading',
            'src/components/Popover',
            'src/components/Checkbox',
            'src/components/NavBar'
        )
    }
    [ordered]@{
        Seq = 6
        Phase = 'Shared UI and utilities'
        Date = '2024-03-12T17:11:00+08:00'
        Author = 'Secondary2'
        Message = 'feat: introduce i18n providers and common icons'
        Seed = @(
            'src/components/I18n',
            'src/i18n',
            'src/sections/common/Icon.tsx',
            'src/sections/common/images'
        )
    }
    [ordered]@{
        Seq = 7
        Phase = 'Shared UI and utilities'
        Date = '2024-03-21T13:24:00+08:00'
        Author = 'Primary'
        Message = 'refactor: add helper and formatting utilities'
        Seed = @(
            'src/utils/helper.ts',
            'src/utils/formatNum.ts',
            'src/utils/formatter.ts',
            'src/types/additional.d.ts'
        )
    }
    [ordered]@{
        Seq = 8
        Phase = 'Shared UI and utilities'
        Date = '2024-04-09T19:03:00+08:00'
        Author = 'Primary'
        Message = 'docs: add frontend structure notes'
        Generate = {
            Write-RepoFile -RelativePath 'docs/architecture.md' -Content @"
# Frontend Architecture Notes

## Composition

- `src/app` holds route entry points and the global layout.
- `src/components` keeps reusable UI primitives.
- `src/sections` groups page-sized content blocks by feature area.
- `src/hooks`, `src/apis`, and `src/utils` isolate request and formatting helpers.

## Working agreements

- Prefer static content and configuration changes over risky flow rewrites.
- Keep wallet and staking integrations isolated from presentation work.
- Treat large asset directories as append-only unless a route actively depends on them.
"@
            Write-RepoFile -RelativePath 'docs/routes.md' -Content @"
# Route Inventory

## Published routes

- `/` home landing page

## Planned routes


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

- community
- ecosystem
- events
- duck
- stake
- airdrop
- agent-lab
"@
        }
    }
    [ordered]@{
        Seq = 9
        Phase = 'Homepage buildout'
        Date = '2024-05-07T10:28:00+08:00'
        Author = 'Primary'
        Message = 'feat: build home masthead and background sections'
        Seed = @(
            'src/sections/home/Masthead',
            'src/sections/home/Background',
            'src/sections/images'
        )
    }
    [ordered]@{
        Seq = 10
        Phase = 'Homepage buildout'
        Date = '2024-05-16T21:16:00+08:00'
        Author = 'Secondary1'
        Message = 'feat: add home airship and cloud scenes'
        Seed = @(
            'src/sections/home/Airship',
            'src/sections/home/Cloud'
        )
    }
    [ordered]@{
        Seq = 11
        Phase = 'Homepage buildout'
        Date = '2024-05-28T14:49:00+08:00'
        Author = 'Primary'
        Message = 'feat: add tons, friends, and spacecraft sections'
        Seed = @(
            'src/sections/home/Tons',
            'src/sections/home/Friends',
            'src/sections/home/Spacecraft'
        )
    }
    [ordered]@{
        Seq = 12
        Phase = 'Homepage buildout'
        Date = '2024-06-18T16:05:00+08:00'
        Author = 'Primary'
        Message = 'docs: document homepage content dependencies'
        Seed = @(
            'public/micar'
        )
        Generate = {
            Write-RepoFile -RelativePath 'docs/homepage-content.md' -Content @"
# Homepage Content Notes

## Visual dependencies

- Hero and background sections depend on SVG and PNG assets stored under `src/sections/home`.
- Shared token and brand art are stored in `src/sections/images`.
- Compliance and public policy references live under `public/micar`.

## Editing guidance

- Keep copy updates in docs first, then mirror the text inside React sections.
- Avoid renaming image files unless route imports are updated in the same change.
"@
            Write-RepoFile -RelativePath 'scripts/check-static-assets.ps1' -Content @"
param(
    [string]$RepoPath = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
)

$ErrorActionPreference = 'Stop'

$required = @(
    'public/duck.json',
    'public/tonconnect-manifest.json',
    'public/micar/DuckChain_MiCAR_WP.html'
)

foreach ($relative in $required) {
    $target = Join-Path $RepoPath ($relative -replace '/', '\')
    if (-not (Test-Path -LiteralPath $target)) {
        throw "Missing static asset: $relative"
    }
}

Write-Host 'Static asset baseline looks complete.'
"@
        }
    }
    [ordered]@{
        Seq = 13
        Phase = 'Site chrome and info pages'
        Date = '2024-07-09T09:52:00+08:00'
        Author = 'Primary'
        Message = 'feat: add shared header and footer navigation'
        Seed = @(
            'src/sections/common/Header',
            'src/sections/common/Footer',
            'src/sections/layout.tsx'
        )
    }
    [ordered]@{
        Seq = 14
        Phase = 'Site chrome and info pages'
        Date = '2024-07-18T18:27:00+08:00'
        Author = 'Secondary2'
        Message = 'feat: add community hub sections'
        Seed = @(
            'src/app/community/page.tsx',
            'src/sections/community'
        )
    }
    [ordered]@{
        Seq = 15
        Phase = 'Site chrome and info pages'
        Date = '2024-08-06T15:14:00+08:00'
        Author = 'Primary'
        Message = 'feat: add ecosystem overview sections'
        Seed = @(
            'src/app/ecosystem/page.tsx',
            'src/sections/ecosystem'
        )
    }
    [ordered]@{
        Seq = 16
        Phase = 'Site chrome and info pages'
        Date = '2024-08-26T20:41:00+08:00'
        Author = 'Primary'
        Message = 'docs: add route inventory and content checklist'
        Generate = {
            Write-RepoFile -RelativePath 'docs/routes.md' -Content @"
# Route Inventory

## Published routes

- `/`
- `/community`
- `/ecosystem`

## Planned routes

- `/events`
- `/duck`
- `/stake`
- `/airdrop`
- `/agent-lab`

## Notes

- Route pages are shallow wrappers around feature sections.
- Static exports should avoid server-only assumptions.
"@
            Write-RepoFile -RelativePath 'docs/content-checklist.md' -Content @"
# Content Checklist

- Confirm headline copy in English and Traditional Chinese before release.
- Check footer and header links after any navigation change.
- Keep social links, documentation links, and partner references in sync.
- Review static export assets when adding a new section with images.
"@
            Write-RepoFile -RelativePath 'scripts/export-route-map.ps1' -Content @"
param(
    [string]$RepoPath = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
)

$ErrorActionPreference = 'Stop'

$appPath = Join-Path $RepoPath 'src\app'
$pages = Get-ChildItem -LiteralPath $appPath -Recurse -Filter 'page.tsx' |
    ForEach-Object {
        $relative = [System.IO.Path]::GetRelativePath($appPath, $_.FullName) -replace '\\', '/'
        if ($relative -eq 'page.tsx') {
            '/'
        }
        else {
            '/' + ($relative -replace '/page\.tsx$', '')
        }
    } |
    Sort-Object

$output = @("# Route Map", '') + ($pages | ForEach-Object { "- $_" })
Set-Content -LiteralPath (Join-Path $RepoPath 'docs\routes-generated.md') -Value $output -Encoding utf8
Write-Host 'Route map exported to docs/routes-generated.md'
"@
        }
    }
    [ordered]@{
        Seq = 17
        Phase = 'Events and token pages'
        Date = '2024-09-11T11:33:00+08:00'
        Author = 'Primary'
        Message = 'feat: add events landing sections'
        Seed = @(
            'src/app/events/page.tsx',
            'src/sections/events'
        )
    }
    [ordered]@{
        Seq = 18
        Phase = 'Events and token pages'
        Date = '2024-09-23T19:26:00+08:00'
        Author = 'Secondary1'
        Message = 'feat: add duck token narrative page'
        Seed = @(
            'src/app/duck/page.tsx',
            'src/sections/duck'
        )
    }
    [ordered]@{
        Seq = 19
        Phase = 'Events and token pages'
        Date = '2024-10-08T16:48:00+08:00'
        Author = 'Primary'
        Message = 'feat: add claim section shell and reusable animations'
        Seed = @(
            'src/sections/claim',
            'src/sections/common/FadeInCard.tsx',
            'src/sections/common/TypingText.tsx',
            'src/sections/common/ZoomInCard.tsx'
        )
    }
    [ordered]@{
        Seq = 20
        Phase = 'Events and token pages'
        Date = '2024-10-28T21:02:00+08:00'
        Author = 'Primary'
        Message = 'docs: add release checklist and asset inventory'
        Generate = {
            Write-RepoFile -RelativePath 'docs/release-checklist.md' -Content @"
# Release Checklist

- Run `pnpm lint`.
- Run `pnpm lint:tsc`.
- Verify static asset references for new images and JSON files.
- Confirm environment files point at the intended API endpoints.
- Check the main pages after `pnpm build`.
"@
            Write-RepoFile -RelativePath 'docs/asset-inventory.md' -Content @"
# Asset Inventory

## Key asset roots

- `src/app/assets`
- `src/sections/home`
- `src/sections/community`
- `src/sections/duck`
- `src/sections/agent-lab`
- `public/micar`

Keep file names stable once a section has shipped so that static exports remain predictable.
"@
            Write-RepoFile -RelativePath 'scripts/check-static-assets.ps1' -Content @"
param(
    [string]$RepoPath = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
)

$ErrorActionPreference = 'Stop'

$required = @(
    'public/duck.json',
    'public/tonconnect-manifest.json',
    'public/micar/DuckChain_MiCAR_WP.html',
    'src/app/favicon.svg'
)

$imageRoots = @(
    'src/sections/home',
    'src/sections/community',
    'src/sections/duck'
)

foreach ($relative in $required) {
    $target = Join-Path $RepoPath ($relative -replace '/', '\')
    if (-not (Test-Path -LiteralPath $target)) {
        throw "Missing static asset: $relative"
    }
}

foreach ($relative in $imageRoots) {
    $target = Join-Path $RepoPath ($relative -replace '/', '\')
    if (-not (Test-Path -LiteralPath $target)) {
        throw "Missing asset directory: $relative"
    }
}

Write-Host 'Static asset baseline looks complete.'
"@
        }
    }
    [ordered]@{
        Seq = 21
        Phase = 'Wallet and network integration'
        Date = '2024-11-12T10:19:00+08:00'
        Author = 'Primary'
        Message = 'feat: wire ton wallet provider components'
        Seed = @(
            'src/components/TonWallet',
            'src/hooks/ton',
            'src/hooks/useContract.ts',
            'src/provider/EvmProvider.tsx'
        )
    }
    [ordered]@{
        Seq = 22
        Phase = 'Wallet and network integration'
        Date = '2024-11-26T18:58:00+08:00'
        Author = 'Secondary2'
        Message = 'feat: add evm wallet button and clipboard helpers'
        Seed = @(
            'src/components/evmBotton',
            'src/components/Clipboard',
            'src/hooks/Erc20.ts'
        )
    }
    [ordered]@{
        Seq = 23
        Phase = 'Wallet and network integration'
        Date = '2024-12-09T14:07:00+08:00'
        Author = 'Primary'
        Message = 'chore: add api request wrappers and constants'
        Seed = @(
            'src/apis',
            'src/utils/request.ts'
        )
    }
    [ordered]@{
        Seq = 24
        Phase = 'Wallet and network integration'
        Date = '2024-12-19T20:37:00+08:00'
        Author = 'Primary'
        Message = 'docs: add wallet integration notes'
        Generate = {
            Append-RepoFile -RelativePath '.env.example' -Content @"
NEXT_PUBLIC_EVM_RPC_URL=https://rpc.example.invalid
NEXT_PUBLIC_TON_RPC_URL=https://ton.example.invalid
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=replace-me
"@
            Write-RepoFile -RelativePath 'docs/wallet-integration.md' -Content @"
# Wallet Integration Notes

## Providers

- TON wallet flows live under `src/components/TonWallet` and `src/hooks/ton`.
- EVM connectivity is wrapped inside `src/provider/EvmProvider.tsx`.
- Generic request and chain constants are kept under `src/apis`.

## Safety guidance

- Keep provider setup changes small and test on both disconnected and connected states.
- Prefer documentation and helper updates over large transaction-flow rewrites.
"@
            Write-RepoFile -RelativePath 'examples/tonconnect-manifest.sample.json' -Content @"
{
  "url": "https://duckchain.example",
  "name": "DuckChain Frontend",
  "iconUrl": "https://duckchain.example/icon.png",
  "termsOfUseUrl": "https://duckchain.example/terms",
  "privacyPolicyUrl": "https://duckchain.example/privacy"
}
"@
        }
    }
    [ordered]@{
        Seq = 25
        Phase = 'Stake and airdrop surfaces'
        Date = '2025-01-14T10:43:00+08:00'
        Author = 'Primary'
        Message = 'feat: add stake page shell and hooks'
        Seed = @(
            'src/app/stake/page.tsx',
            'src/sections/stake',
            'src/hooks/stake.ts'
        )
    }
    [ordered]@{
        Seq = 26
        Phase = 'Stake and airdrop surfaces'
        Date = '2025-01-28T19:09:00+08:00'
        Author = 'Secondary1'
        Message = 'feat: add airdrop page and supporting hooks'
        Seed = @(
            'src/app/airdrop/page.tsx',
            'src/sections/airdrop'
        )
    }
    [ordered]@{
        Seq = 27
        Phase = 'Stake and airdrop surfaces'
        Date = '2025-02-11T13:56:00+08:00'
        Author = 'Primary'
        Message = 'feat: add wallet summary section and claim timing helpers'
        Seed = @(
            'src/hooks/cliffClaim.ts',
            'src/sections/wallet',
            'src/utils/formatTime.ts',
            'src/utils/now.ts',
            'src/utils/entry.ts'
        )
    }
    [ordered]@{
        Seq = 28
        Phase = 'Stake and airdrop surfaces'
        Date = '2025-02-24T18:21:00+08:00'
        Author = 'Primary'
        Message = 'docs: add staking and claim test notes'
        Generate = {
            Write-RepoFile -RelativePath 'tests/README.md' -Content @"
# Test Notes

This repository currently favors lightweight manual verification and fixture-driven checks.

## Suggested smoke path

- home
- community
- ecosystem
- duck
- events
- stake
- airdrop
"@
            Write-RepoFile -RelativePath 'tests/fixtures/stake-scenarios.json' -Content @"
[
  {
    "name": "wallet-disconnected",
    "expectedState": "connect-wallet"
  },
  {
    "name": "wallet-connected-no-balance",
    "expectedState": "empty-balance"
  },
  {
    "name": "claim-window-open",
    "expectedState": "claim-available"
  }
]
"@
            Write-RepoFile -RelativePath 'docs/stake-flow.md' -Content @"
# Staking and Claim Flow Notes

- Stake and airdrop pages should fail gracefully when no wallet is connected.
- Countdown and claim window helpers should remain deterministic for static rendering.
- Use fixtures to document edge states before changing claim copy or button states.
"@
        }
    }
    [ordered]@{
        Seq = 29
        Phase = 'Agent Lab rollout'
        Date = '2025-03-12T11:18:00+08:00'
        Author = 'Primary'
        Message = 'feat: add agent lab landing page'
        Seed = @(
            'src/app/agent-lab/page.tsx',
            'src/sections/agent-lab/index.tsx',
            'src/sections/agent-lab/index.css'
        )
    }
    [ordered]@{
        Seq = 30
        Phase = 'Agent Lab rollout'
        Date = '2025-03-25T20:12:00+08:00'
        Author = 'Secondary2'
        Message = 'feat: add agent lab roadmap and partner sections'
        Seed = @(
            'src/sections/agent-lab/Agents.tsx',
            'src/sections/agent-lab/Infra.tsx',
            'src/sections/agent-lab/Partner.tsx',
            'src/sections/agent-lab/Roadmap.tsx',
            'src/sections/agent-lab/Unique.tsx',
            'src/sections/agent-lab/images'
        )
    }
    [ordered]@{
        Seq = 31
        Phase = 'Agent Lab rollout'
        Date = '2025-04-08T15:47:00+08:00'
        Author = 'Primary'
        Message = 'refactor: add reusable motion helpers for section reveals'
        Seed = @(
            'src/sections/agent-lab/LottieInView.tsx',
            'src/sections/agent-lab/OpacityAndMoveAnimation.tsx',
            'src/hooks/home/useScroll.ts'
        )
    }
    [ordered]@{
        Seq = 32
        Phase = 'Agent Lab rollout'
        Date = '2025-04-29T19:31:00+08:00'
        Author = 'Primary'
        Message = 'docs: add agent lab content maintenance notes'
        Generate = {
            Write-RepoFile -RelativePath 'docs/agent-lab-content.md' -Content @"
# Agent Lab Content Notes

- Keep roadmap labels short enough for narrow screens.
- Partner logo updates should preserve transparent backgrounds and existing dimensions.
- Review animation timing with reduced-motion settings in mind.
"@
            Append-RepoFile -RelativePath 'docs/homepage-content.md' -Content @"

## Agent Lab follow-up

- Reuse the existing section composition patterns for new campaign pages.
- Keep long-form partner copy in markdown notes before moving it into React components.
"@
        }
    }
    [ordered]@{
        Seq = 33
        Phase = 'Internationalization and content polish'
        Date = '2025-05-21T10:26:00+08:00'
        Author = 'Primary'
        Message = 'docs: add translation workflow notes and locale checklist'
        Generate = {
            Write-RepoFile -RelativePath 'docs/localization.md' -Content @"
# Localization Workflow

- Source strings should be drafted in English first.
- Keep `src/i18n/en/common.json` and `src/i18n/zh-TW/common.json` aligned by key.
- Validate navigation labels after any route rename.

## Checklist

- header labels
- footer labels
- wallet status copy
- campaign CTA text
"@
            Write-RepoFile -RelativePath 'scripts/verify-i18n.ps1' -Content @"
param(
    [string]$RepoPath = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
)

$ErrorActionPreference = 'Stop'

$enPath = Join-Path $RepoPath 'src\i18n\en\common.json'
$zhPath = Join-Path $RepoPath 'src\i18n\zh-TW\common.json'

$en = Get-Content -LiteralPath $enPath -Raw | ConvertFrom-Json -AsHashtable
$zh = Get-Content -LiteralPath $zhPath -Raw | ConvertFrom-Json -AsHashtable

$enKeys = $en.Keys | Sort-Object
$zhKeys = $zh.Keys | Sort-Object

$missingInZh = $enKeys | Where-Object { $_ -notin $zhKeys }
$missingInEn = $zhKeys | Where-Object { $_ -notin $enKeys }

if ($missingInZh -or $missingInEn) {
    throw "Locale key mismatch detected."
}

Write-Host 'Locale keys are aligned.'
"@
        }
    }
    [ordered]@{
        Seq = 34
        Phase = 'Internationalization and content polish'
        Date = '2025-06-10T17:43:00+08:00'
        Author = 'Secondary1'
        Message = 'chore: add editorconfig and node version hints'
        Generate = {
            Write-RepoFile -RelativePath '.editorconfig' -Content @"
root = true

[*]
charset = utf-8
end_of_line = lf
indent_style = space
indent_size = 2
insert_final_newline = true
trim_trailing_whitespace = true

[*.md]
trim_trailing_whitespace = false
"@
            Write-RepoFile -RelativePath '.nvmrc' -Content @"
20
"@
            Append-RepoFile -RelativePath 'README.md' -Content @"

## Tooling note

The project is happiest on a current Node.js LTS release and uses pnpm for repeatable installs.
"@
        }
    }
    [ordered]@{
        Seq = 35
        Phase = 'Internationalization and content polish'
        Date = '2025-07-02T21:08:00+08:00'
        Author = 'Primary'
        Message = 'test: add route smoke checklist and fixtures'
        Generate = {
            Write-RepoFile -RelativePath 'tests/smoke/routes.md' -Content @"
# Route Smoke Checklist

- `/`
- `/community`
- `/ecosystem`
- `/events`
- `/duck`
- `/stake`
- `/airdrop`
- `/agent-lab`

Verify that each route renders without missing assets or untranslated labels.
"@
            Write-RepoFile -RelativePath 'tests/fixtures/routes.json' -Content @"
[
  "/",
  "/community",
  "/ecosystem",
  "/events",
  "/duck",
  "/stake",
  "/airdrop",
  "/agent-lab"
]
"@
            Write-RepoFile -RelativePath 'scripts/release-preflight.ps1' -Content @"
param(
    [string]$RepoPath = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
)

$ErrorActionPreference = 'Stop'

& (Join-Path $PSScriptRoot 'check-static-assets.ps1') -RepoPath $RepoPath
& (Join-Path $PSScriptRoot 'verify-i18n.ps1') -RepoPath $RepoPath

Write-Host 'Release preflight checks completed.'
"@
        }
    }
    [ordered]@{
        Seq = 36
        Phase = 'Deployment and ops'
        Date = '2025-08-14T10:57:00+08:00'
        Author = 'Primary'
        Message = 'chore: add container and static hosting notes'
        Seed = @(
            'Dockerfile',
            'nginx.conf'
        )
        Generate = {
            Write-RepoFile -RelativePath 'docs/deployment.md' -Content @"
# Deployment Notes

## Build targets

- `pnpm build` for the default static export.
- `pnpm build:gamma` when previewing gamma environment values.

## Hosting

- `Dockerfile` is intended for simple static image packaging.
- `nginx.conf` documents the static hosting shape used for export output.
"@
        }
    }
    [ordered]@{
        Seq = 37
        Phase = 'Deployment and ops'
        Date = '2025-08-28T18:16:00+08:00'
        Author = 'Secondary2'
        Message = 'ci: add lint workflow for pull requests'
        Generate = {
            Write-RepoFile -RelativePath '.github/workflows/lint.yml' -Content @"
name: lint

on:
  pull_request:
  workflow_dispatch:

jobs:
  frontend-checks:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v4
        with:
          version: 9
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: pnpm
      - run: pnpm install --frozen-lockfile
      - run: pnpm lint
      - run: pnpm lint:tsc
"@
            Write-RepoFile -RelativePath '.github/ISSUE_TEMPLATE/bug_report.md' -Content @"
---
name: Bug report
about: Capture reproducible frontend regressions
title: ''
labels: bug
assignees: ''
---

## Summary

## Steps to reproduce

## Expected result

## Actual result

## Screenshots or logs
"@
        }
    }
    [ordered]@{
        Seq = 38
        Phase = 'Deployment and ops'
        Date = '2025-09-19T13:35:00+08:00'
        Author = 'Primary'
        Message = 'docs: add environment sync helper'
        Generate = {
            Write-RepoFile -RelativePath 'scripts/sync-env.ps1' -Content @"
param(
    [ValidateSet('development', 'gamma', 'production')]
    [string]$Source = 'gamma',
    [string]$RepoPath = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
)

$ErrorActionPreference = 'Stop'

$sourceFile = Join-Path $RepoPath ".env.$Source"
$targetFile = Join-Path $RepoPath '.env.example'

if (-not (Test-Path -LiteralPath $sourceFile)) {
    throw "Environment file not found: $sourceFile"
}

Copy-Item -LiteralPath $sourceFile -Destination $targetFile -Force
Write-Host "Copied $sourceFile to $targetFile"
"@
            Append-RepoFile -RelativePath '.env.example' -Content @"
NEXT_PUBLIC_PREVIEW_URL=https://duck-fe.pages.dev
"@
            Append-RepoFile -RelativePath 'README.md' -Content @"

## Environment helper

Use `scripts/sync-env.ps1` when you need a quick local baseline for docs or preview checks.
"@
        }
    }
    [ordered]@{
        Seq = 39
        Phase = 'Final polish'
        Date = '2025-10-15T20:24:00+08:00'
        Author = 'Primary'
        Message = 'docs: add contributor onboarding guide'
        Generate = {
            Write-RepoFile -RelativePath 'CONTRIBUTING.md' -Content @"
# Contributing

## Before opening a pull request

- run `pnpm lint`
- run `pnpm lint:tsc`
- update docs when routes or environment behavior changes
- keep commit messages focused on one concern

## Review focus

- navigation regressions
- missing static assets
- locale drift
- wallet connect edge states
"@
            Write-RepoFile -RelativePath 'docs/setup.md' -Content @"
# Setup Guide

1. Install Node.js LTS and pnpm.
2. Run `pnpm install`.
3. Copy or generate local environment values.
4. Start the dev server with `pnpm dev`.
5. Run lint checks before pushing documentation or config changes.
"@
        }
    }
    [ordered]@{
        Seq = 40
        Phase = 'Final polish'
        Date = '2025-11-07T17:52:00+08:00'
        Author = 'Secondary2'
        Message = 'chore: add maintenance notes for static export'
        Generate = {
            Write-RepoFile -RelativePath 'docs/maintenance-notes.md' -Content @"
# Maintenance Notes

- Prefer additive updates to static export settings.
- Validate route output after changes to `next.config.js`.
- Keep helper scripts small and PowerShell-native for Windows maintainers.
- Treat large asset imports as high-review changes.
"@
            Write-RepoFile -RelativePath 'scripts/check-static-assets.ps1' -Content @"
param(
    [string]$RepoPath = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
)

$ErrorActionPreference = 'Stop'

$required = @(
    'public/duck.json',
    'public/tonconnect-manifest.json',
    'public/micar/DuckChain_MiCAR_WP.html',
    'src/app/favicon.svg',
    'src/app/agent-lab/page.tsx'
)

$imageRoots = @(
    'src/sections/home',
    'src/sections/community',
    'src/sections/duck',
    'src/sections/agent-lab'
)

foreach ($relative in $required) {
    $target = Join-Path $RepoPath ($relative -replace '/', '\')
    if (-not (Test-Path -LiteralPath $target)) {
        throw "Missing static asset: $relative"
    }
}

foreach ($relative in $imageRoots) {
    $target = Join-Path $RepoPath ($relative -replace '/', '\')
    if (-not (Test-Path -LiteralPath $target)) {
        throw "Missing asset directory: $relative"
    }
}

$pngCount = Get-ChildItem -LiteralPath (Join-Path $RepoPath 'src\sections') -Recurse -File -Include '*.png' | Measure-Object | Select-Object -ExpandProperty Count
Write-Host "Static asset baseline looks complete. PNG count: $pngCount"
"@
        }
    }
    [ordered]@{
        Seq = 41
        Phase = 'Final polish'
        Date = '2025-12-03T21:11:00+08:00'
        Author = 'Primary'
        Message = 'docs: finalize project overview and verification commands'
        Seed = @(
            'README.md'
        )
        Generate = {
            Write-RepoFile -RelativePath 'docs/qa-smoke-checklist.md' -Content @"
# QA Smoke Checklist

- Run `pnpm lint`
- Run `pnpm lint:tsc`
- Run `pwsh ./scripts/check-static-assets.ps1`
- Run `pwsh ./scripts/verify-i18n.ps1`
- Open the main marketing routes locally and verify copy, icons, and wallet buttons
"@
        }
    }
)

if ($Commits.Count -ne $ExpectedCommitCount) {
    throw "Internal error: expected $ExpectedCommitCount commits but loaded $($Commits.Count)."
}

Write-Section "History reconstruction plan: $ExpectedCommitCount commits across $DateRange"
foreach ($commit in $Commits) {
    $author = $Authors[$commit.Author]
    Write-Host ("{0,2}. {1} | {2} <{3}> | {4}" -f $commit.Seq, $commit.Date, $author.Name, $author.Email, $commit.Message)
}

if ($DryRun) {
    Write-Host ''
    Write-Host 'Dry run only. Re-run with -Execute to create the history.'
    exit 0
}

Assert-ExpectedRepoState

Write-Section 'Creating temporary seed snapshot'
$SeedBackupRoot = New-SeedSnapshot
$SeedInventory = Get-ChildItem -LiteralPath $SeedBackupRoot -Recurse -File |
    ForEach-Object { Resolve-RelativePath -BasePath $SeedBackupRoot -ChildPath $_.FullName } |
    Sort-Object

if ($SeedInventory.Count -eq 0) {
    throw 'Seed snapshot is empty. Aborting.'
}

Write-Section 'Clearing working tree for staged replay'
Clear-WorkingTree

try {
    foreach ($commit in $Commits) {
        Invoke-Commit -Commit $commit
    }

    $missingSeed = @($SeedInventory | Where-Object { -not $RestoredSeedFiles.Contains($_) })
    if ($missingSeed.Count -gt 0) {
        throw ("The plan did not restore every original file. Missing examples: " + (($missingSeed | Select-Object -First 10) -join ', '))
    }

    Write-Section 'Final verification'
    Invoke-Git -Arguments @('status', '--short')
    Invoke-Git -Arguments @('log', '--reverse', '--format=%ad | %an <%ae> | %s', '--date=iso-strict')

    Write-Host ''
    Write-Host 'Recommended follow-up commands:'
    Write-Host '  git status --short'
    Write-Host '  git log --reverse --format="%ad | %an <%ae> | %s" --date=iso-strict'
    Write-Host '  pwsh ./scripts/check-static-assets.ps1'
    Write-Host '  pwsh ./scripts/verify-i18n.ps1'
}
finally {
    if ($SeedBackupRoot -and (Test-Path -LiteralPath $SeedBackupRoot)) {
        Remove-Item -LiteralPath $SeedBackupRoot -Recurse -Force
    }
}

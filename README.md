# DuckChain Frontend

This repository contains the DuckChain website and campaign frontend, built with Next.js 14 App Router. It covers the main DuckChain website, `$DUCK` token page, Stake, Airdrop, Community, Ecosystem, Events, and Agent Lab / Creator Hub experiences.

The project integrates both TON and EVM wallet flows and is built as a static-exported frontend, which makes it suitable for deployment to CDN-backed static hosting, object storage, or Nginx.

## Overview

- Framework: Next.js 14 + React 18 + TypeScript 5
- Styling: Tailwind CSS 3 + custom CSS
- Wallet support: TON Connect, Reown AppKit, web3-react
- Data fetching: TanStack Query, SWR, and custom request utilities
- State management: Zustand
- Internationalization: react-i18next
- Build mode: static export via `output: 'export'`
- Default local port: `9013`

## Main Pages

The project currently includes the following routes and business modules:

| Route | Description | Primary Directory |
| --- | --- | --- |
| `/` | Main landing page with hero, ecosystem messaging, and community entry points | `src/sections/home` |
| `/duck` | `$DUCK` token page, utilities, and trading-related content | `src/sections/duck` |
| `/stake` | Stake page with wallet connection, staking content, and records | `src/sections/stake` |
| `/airdrop` | Airdrop / claim experience | `src/sections/airdrop` |
| `/community` | Community hub, events, and Ambassador Program | `src/sections/community` |
| `/ecosystem` | Ecosystem directory page | `src/sections/ecosystem` |
| `/events` | Events landing page | `src/sections/events` |
| `/agent-lab` | Agent Lab / Creator Hub page | `src/sections/agent-lab` |

Shared UI such as navigation, header, footer, modal, input, and button components lives in `src/components` and `src/sections/common`.

## Tech Stack

| Category | Technology |
| --- | --- |
| Framework | Next.js 14 |
| UI | React 18 |
| Language | TypeScript 5 |
| Styling | Tailwind CSS 3, PostCSS |
| State | Zustand |
| Data Fetching | TanStack Query, SWR |
| TON Wallet | `@tonconnect/ui-react`, `@ton/core`, `@ton/ton`, `tonweb` |
| EVM Wallet | `@reown/appkit`, `@web3-react/*`, `ethers`, `web3` |
| i18n | `react-i18next` |
| Animation | `animate.css`, `lottie-web` |
| SVG Handling | `@svgr/webpack` |

## Getting Started

### 1. Requirements

- Node.js `>= 16`
- `pnpm` is recommended

### 2. Install dependencies

```bash
pnpm install
```

### 3. Start local development

```bash
pnpm dev
```

Default local URL:

```text
http://localhost:9013
```

## Available Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Start the local development server on port `9013` |
| `pnpm build` | Run the production build and generate static export output |
| `pnpm build:gamma` | Copy `.env.gamma` to `.env.production` and then build |
| `pnpm start` | Start the Next.js production server |
| `pnpm start:static` | Preview the exported `out` directory locally with `serve` |
| `pnpm lint` | Run Next.js ESLint checks |
| `pnpm lint:tsc` | Run TypeScript type checking |
| `pnpm lint:prettier` | Check formatting for TS/TSX/JSON files under `src` |
| `pnpm fix:prettier` | Fix formatting issues with Prettier |

## Environment Variables

The repository currently includes these environment files:

- `.env.development`
- `.env.gamma`
- `.env.production`

The public environment variables currently used in the project include:

| Variable | Description |
| --- | --- |
| `NEXT_PUBLIC_ENV` | Environment identifier such as `DEV`, `GAMMA`, or `PRODUCTION` |
| `NEXT_PUBLIC_API` | Main business API endpoint |
| `NEXT_PUBLIC_GAME` | Game-related URL or entry configuration |
| `NEXT_PUBLIC_API_GAME` | Game API endpoint |
| `NEXT_PUBLIC_DAPP_HTTPS_URL` | Base URL for DApp / H5 related flows |

### Local development

Local development uses `.env.development` by default:

```bash
pnpm dev
```

### Gamma build

```bash
pnpm build:gamma
```

This command copies `.env.gamma` to `.env.production` and then runs `next build`.

If `cp` is not available in your shell environment, use an equivalent copy command first. For example in PowerShell:

```powershell
Copy-Item .env.gamma .env.production -Force
pnpm build
```

### Production build

```bash
pnpm build
```

## Build and Deployment

### Static export

The project enables the following settings in [next.config.js](/C:/Project/canton/duckchain/duck-fe/next.config.js):

- `output: 'export'`
- `images.unoptimized = true`

This means the build output is a static site and can be deployed to:

- Nginx
- OSS / COS / S3 + CDN
- Cloudflare Pages
- Any other static hosting platform

### Build output

Run:

```bash
pnpm build
```

Then preview the exported output locally with:

```bash
pnpm start:static
```

This serves the generated `out` directory.

### Docker deployment

The repository already includes:

- [Dockerfile](/C:/Project/canton/duckchain/duck-fe/Dockerfile)
- [nginx.conf](/C:/Project/canton/duckchain/duck-fe/nginx.conf)

The deployment flow is roughly:

1. Run `pnpm build` locally or in CI
2. Generate the `out/` static output
3. Copy `out/` into the Nginx web root in the Docker image
4. Serve the site using `nginx.conf`

The current Nginx config uses `try_files $uri $uri.html $uri/ =404;` to support static-exported route access.

## Project Structure

```text
duck-fe/
├── public/                  # Public static assets
├── src/
│   ├── app/                 # Next.js App Router entries and global styles
│   ├── apis/                # API wrappers and constants
│   ├── components/          # Reusable UI components such as buttons, modals, wallets, and forms
│   ├── hooks/               # Business hooks and chain interaction hooks
│   ├── i18n/                # i18n resources and setup
│   ├── provider/            # Global providers such as the EVM provider
│   ├── sections/            # Page-level sections and business modules
│   ├── types/               # Type declarations
│   └── utils/               # Request, formatting, time, animation, and utility helpers
├── .env.development         # Development environment variables
├── .env.gamma               # Gamma environment variables
├── .env.production          # Production environment variables
├── next.config.js           # Next.js configuration
├── tailwind.config.ts       # Tailwind configuration
├── Dockerfile               # Static site image build file
└── nginx.conf               # Nginx configuration
```

## Runtime Architecture

### Global providers

The root layout in [src/app/layout.tsx](/C:/Project/canton/duckchain/duck-fe/src/app/layout.tsx) wires in:

- `TonContextProvider` for TON wallet integration
- `I18nContextProvider` for internationalization
- `AppKit` for EVM wallet integration

If you add a new app-wide capability that needs global context, this is the right place to attach it.

### Routing and page composition

The project uses App Router, where each page is defined under `src/app/**/page.tsx`. Inside each route, most page content is assembled from `src/sections/**`, which keeps marketing and campaign pages modular and easier to maintain.

### SVG handling

The SVG setup in [next.config.js](/C:/Project/canton/duckchain/duck-fe/next.config.js) uses `@svgr/webpack`:

- `*.svg?url` is treated as a file URL
- other `*.svg` imports are treated as React components

Choose the import style based on whether you need a URL or an inline SVG component.

## Development Notes

- For new pages, add the route entry under `src/app` and place the actual page modules under `src/sections`
- Put reusable logic in `src/components`, `src/hooks`, or `src/utils` instead of duplicating page-specific code
- When adding a new environment variable, update all relevant `.env.*` files to avoid cross-environment drift
- Keep static assets close to their business modules where possible to reduce cross-directory coupling
- Run at least `pnpm lint` and `pnpm lint:tsc` before submitting changes

## FAQ

### 1. Why does `pnpm build` generate a static site instead of an SSR deployment?

Because the project uses `output: 'export'`, the current deployment target is a static site rather than a Node.js SSR runtime.

### 2. Why is `images.unoptimized` enabled?

Because the app is exported as a static site and does not rely on Next.js image optimization at runtime.

### 3. Why can `build:gamma` fail in some environments?

Because the script uses `cp .env.gamma .env.production`. If your shell does not support `cp`, replace it with the equivalent copy command for your environment.

## Documentation Maintenance

This README should be updated when:

- a route is added or removed
- environment variables change
- the build or deployment flow changes
- wallet integration changes
- the project structure changes significantly

## References

- Next.js: https://nextjs.org/docs
- Tailwind CSS: https://tailwindcss.com/docs
- TON Connect: https://github.com/ton-connect/sdk
- Reown AppKit: https://reown.com/
- Ethers.js: https://docs.ethers.org/

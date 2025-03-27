export const ECOSYSTEM_API =
  process.env.NEXT_PUBLIC_ENV !== 'PRODUCTION'
    ? 'https://fxapi.duckchain.io/public/home/list'
    : 'https://bbc.duckchain.io/public/home/list'

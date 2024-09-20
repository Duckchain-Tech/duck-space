'use client'

import { createAppKit } from '@reown/appkit/react'
import { EthersAdapter } from '@reown/appkit-adapter-ethers'
import { mainnet } from '@reown/appkit/networks'
import { defineChain } from '@reown/appkit/networks'

// Define the custom network
const customNetwork = defineChain({
  id: 5545,
  caipNetworkId: 'eip155:5545',
  chainNamespace: 'eip155',
  name: 'Duck chain',
  nativeCurrency: {
    decimals: 18,
    name: 'TON',
    symbol: 'TON',
  },
  rpcUrls: {
    default: {
      http: ['https://rpc.duckchain.io'],
      webSocket: ['https://duckchain.io/'],
    },
  },
  blockExplorers: {
    default: { name: 'Explorer', url: 'https://scan.duckchain.io/' },
  },
  contracts: {},
})

// 1. Get projectId at https://cloud.reown.com
const projectId = '8889c73932fb6e53f9b8aa5368b173c3'

// 2. Create a metadata object
const metadata = {
  name: 'DuckChain',
  description: 'DuckChain',
  url: 'https://duckchain.io/', // origin must match your domain & subdomain
  icons: ['https://duckchain.io/_next/static/media/favicon.5a1c6871.svg'],
}

// 3. Create the AppKit instance
createAppKit({
  adapters: [new EthersAdapter()],
  metadata,
  networks: [customNetwork],
  projectId,
  themeMode: 'light',
  features: {
    connectMethodsOrder: ['wallet'],
    // analytics: true, // Optional - defaults to your Cloud configuration
  },
})

export default function AppKit({ children }: { children: React.ReactNode }) {
  return <div>{children}</div>
}

'use client'

import { ReactNode } from 'react'
import { TonConnectUIProvider } from '@tonconnect/ui-react'

export const TonContextProvider = ({ children }: { children: ReactNode }) => {
  return (
    <TonConnectUIProvider manifestUrl="https://duckchain.io/tonconnect-manifest.json">
      {children}
    </TonConnectUIProvider>
  )
}

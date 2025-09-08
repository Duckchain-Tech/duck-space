import './globals.css'
import 'animate.css'
import 'animate.css/animate.min.css'

import { I18nContextProvider } from '@/components/I18n/I18nContextProvider'
import { TonContextProvider } from '@/components/TonWallet/TonContextProvider'
import AppKit from '@/provider/EvmProvider'

import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'

import { twMerge } from 'tailwind-merge'

import dayjs from 'dayjs'
import utc from 'dayjs/plugin/utc'
import timezone from 'dayjs/plugin/timezone'
dayjs.extend(utc)
dayjs.extend(timezone)

import dynamic from 'next/dynamic'
const LayDynmic = dynamic(() => import('@/sections/layout'), {
  ssr: false,
})

// @ts-ignore
import favicon from './favicon.svg?url'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'DuckChain',
  description: 'DuckChain',
  icons: [favicon.src],
}

export const viewport: Viewport = {
  initialScale: 1,
  width: 'device-width',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={twMerge(inter.className)}>
        <LayDynmic>
          <TonContextProvider>
            <I18nContextProvider>
              <AppKit>{children}</AppKit>
            </I18nContextProvider>
          </TonContextProvider>
        </LayDynmic>
      </body>
    </html>
  )
}

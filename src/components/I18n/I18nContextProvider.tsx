'use client'

import '@/i18n'
import { ReactNode } from 'react'

export function I18nContextProvider({ children }: { children: ReactNode }) {
  return <>{children}</>
}

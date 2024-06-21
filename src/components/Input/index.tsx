import { InputHTMLAttributes, ReactNode } from 'react'
import { twMerge } from 'tailwind-merge'

type InputProps = Merge<
  InputHTMLAttributes<HTMLInputElement>,
  {
    prefix?: ReactNode
    suffix?: ReactNode
    innerClassName?: string
  }
>


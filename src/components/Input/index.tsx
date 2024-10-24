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

export default function Input({
  className,
  prefix,
  suffix,
  innerClassName,
  ...restProps
}: InputProps) {
  return (
    <div className={twMerge('m-input', className)}>
      {prefix}
      <input
        className={twMerge('m-input-inner', innerClassName)}
        type="text"
        {...restProps}
      />
      {suffix}
    </div>
  )
}

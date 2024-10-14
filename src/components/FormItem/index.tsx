import { ReactNode } from 'react'
import { twMerge } from 'tailwind-merge'

interface FormItemProps {
  inline?: boolean
  className?: string
  label?: string | ReactNode
  labelClassName?: string
  value?: string | ReactNode
  valueClassName?: string
  children?: string | ReactNode
}

export default function FormItem({
  inline,
  className,
  label,
  labelClassName,
  value,
  valueClassName,
  children,
}: FormItemProps) {
  return (
    <div className={twMerge(inline ? 'flex items-center' : 'block', className)}>
      {label && (
        <label className={twMerge('block', labelClassName)}>{label}</label>
      )}
      {value && (
        <div className={twMerge(inline && 'flex-1 text-right', valueClassName)}>
          {value}
        </div>
      )}
      {children}
    </div>
  )
}

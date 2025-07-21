import { InputHTMLAttributes, ReactNode } from 'react'
import { twMerge } from 'tailwind-merge'

type CheckboxProps = Merge<
  InputHTMLAttributes<HTMLInputElement>,
  {
    children?: string | ReactNode
    innerClassName?: string
  }
>

export default function Checkbox({
  className,
  innerClassName,
  children,
  ...restProps
}: CheckboxProps) {
  return (
    <label className={twMerge('m-checkbox', className)}>
      <span className={twMerge('m-checkbox-inner', innerClassName)}>
        <input className="m-checkbox-input" type="checkbox" {...restProps} />
        <span className="m-checkbox-appearance"></span>
      </span>
      {children && <span className="m-checkbox-label">{children}</span>}
    </label>
  )
}

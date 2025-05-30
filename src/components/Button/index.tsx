import {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  MouseEventHandler,
  MouseEvent,
  useState,
} from 'react'
import Loading from '@/components/Loading'
import { twMerge } from 'tailwind-merge'

export type ButtonProps = Merge<
  | AnchorHTMLAttributes<HTMLAnchorElement>
  | ButtonHTMLAttributes<HTMLButtonElement>,
  {
    variant?: 'fill' | 'outline'
    type?: 'anchor' | 'button'
    disabled?: boolean
    loader?: boolean
  }
>

export default function Button({
  className,
  variant,
  type,
  disabled,
  loader,
  children,
  onClick,
  ...restProps
}: ButtonProps) {
  const [loading, setLoading] = useState(false)

  const _className = twMerge(
    'm-btn',
    `m-btn-${variant || 'fill'}`,
    disabled ? 'disabled' : '',
    className,
  )

  let _children = children
  if (loading) {
    _children = <Loading className="h-full w-full object-contain" />
  }

  const _onClick = async (
    evt: MouseEvent<HTMLAnchorElement> & MouseEvent<HTMLButtonElement>,
  ) => {
    if (disabled || loading) return

    try {
      setLoading(true)
      await onClick?.(evt)
    } catch (err) {
      throw err
    } finally {
      setLoading(false)
    }
  }

  let button = null
  if (type === 'button') {
    button = (
      <button
        className={_className}
        onClick={_onClick as MouseEventHandler<HTMLButtonElement>}
        {...(restProps as ButtonHTMLAttributes<HTMLButtonElement>)}
      >
        {_children}
      </button>
    )
  } else {
    button = (
      <a
        className={_className}
        onClick={_onClick as MouseEventHandler<HTMLAnchorElement>}
        {...(restProps as AnchorHTMLAttributes<HTMLAnchorElement>)}
      >
        {_children}
      </a>
    )
  }

  return button
}

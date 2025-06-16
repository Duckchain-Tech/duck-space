import { ReactNode } from 'react'
import { twMerge } from 'tailwind-merge'

interface NavBarProps {
  className?: string
  title?: string
  onBack?: () => void
  left?: ReactNode
  center?: ReactNode
  right?: ReactNode
}

export default function NavBar({
  className,
  title,
  onBack,
  left,
  center,
  right,
}: NavBarProps) {
  return (
    <div
      className={twMerge(
        'relative z-50 flex h-[70px] items-center px-4',
        className,
      )}
    >
      {left ||
        (onBack && (
          <a
            className="flex h-8 w-8 cursor-pointer items-center justify-center"
            onClick={onBack}
          >
            <i className="inline-block h-[10px] w-[10px] -rotate-45 border-l-2 border-t-2"></i>
          </a>
        ))}
      {center || <h1 className="flex-1 text-center text-white">{title}</h1>}
      {right}
    </div>
  )
}

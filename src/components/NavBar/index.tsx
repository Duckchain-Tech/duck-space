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

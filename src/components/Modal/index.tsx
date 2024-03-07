import { ReactNode } from 'react'
import { twMerge } from 'tailwind-merge'

interface ModalProps {
  className?: string
  children: ReactNode
  hideBackdrop?: boolean
  onBackdropClick?: () => void
}

export default function Modal({
  className,
  children,
  hideBackdrop,
  onBackdropClick,
}: ModalProps) {
  return (
    <div className={twMerge('m-modal', className)}>
      {!hideBackdrop && (
        <div className="m-modal-bg" onClick={onBackdropClick}></div>
      )}
      {children}
    </div>
  )
}

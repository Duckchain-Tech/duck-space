'use client'
import React, { useEffect, useState, useRef } from 'react'

import { twMerge } from 'tailwind-merge'

import show from './show'

import ImgSuccess from './images/success.png'
import ImgFaild from './images/failed.png'

interface MessageType {
  open?: boolean
  status?: 'succ' | 'warn' | 'error' | 'tip'
  className: string
  tips?: React.ReactNode
  delay?: number
  onClose?: () => void
}

export function Message(props: MessageType) {
  const {
    open,
    status,
    onClose,
    delay = 2000,
    tips,

    className,
  } = props

  const [show, setShow] = useState<boolean>(false)
  const timer = useRef<NodeJS.Timeout>()

  const handleClose = () => {
    setShow(false)
    onClose?.()
  }

  useEffect(() => {
    if (timer.current) clearTimeout(timer.current)

    if (open) setShow(open)

    if (open && delay) {
      timer.current = setTimeout(() => {
        handleClose()
      }, delay)
    }

    return () => {
      if (timer.current) clearTimeout(timer.current)
    }
  }, [open, delay])

  return (
    <div
      className={twMerge(
        'pointer-events-none fixed left-1/2 top-8 z-50 flex -translate-x-1/2 scale-0 justify-center gap-1 rounded-xl bg-black px-3 py-2.5 font-medium',
        show && 'scale-100',
        className,
      )}
    >
      <div className="flex items-center justify-start gap-2 break-words font-bold">
        {status === 'succ' && (
          <img src={ImgSuccess.src} alt="" className="h-5 w-5 select-none" />
        )}
        {status === 'error' && (
          <img src={ImgFaild.src} alt="" className="h-5 w-5 select-none" />
        )}
        {tips}
      </div>
    </div>
  )
}

export function showSucc(
  tips?: React.ReactNode,
  delay?: number,
  icoType?: 'egg' | 'duck' | 'star' | null,
) {
  return show(
    <Message
      open
      status="succ"
      className="bg-[#52C41A] text-[#0D0C00] shadow-[0px_4px_10px_0px_#0000001A]"
      tips={tips}
    />,
    delay,
  )
}

export function showError(tips?: React.ReactNode, delay?: number) {
  return show(
    <Message
      open
      status="error"
      className="bg-[#EC5A5A] text-[#0D0C00] shadow-[0px_4px_10px_0px_#0000001A]"
      tips={tips}
    />,
    delay,
  )
}

export default Message

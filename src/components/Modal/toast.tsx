import { useEffect, useState } from 'react'
import Modal from './index'
import show from './show'
import { twMerge } from 'tailwind-merge'

interface ToastProps {
  text: string
  duration: number
  onHide: () => void
}

function Toast({ text, duration, onHide }: ToastProps) {
  const [visible, setVisible] = useState(true)
  const [animate, setAnimate] = useState('in')

  useEffect(
    () => {
      setTimeout(() => {
        setAnimate('out')
        setTimeout(() => {
          setVisible(false)
          onHide()
        }, 300)
      }, duration)
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  )

  if (!visible) return

  return (
    <Modal
      className="bottom-auto h-0 items-start overflow-visible"
      hideBackdrop
    >
      <div
        className={twMerge(
          'mt-32 inline-block max-w-[80%] rounded-lg bg-[rgba(255,255,255,.95)] px-4 py-2 text-sm shadow-[0_0_6px_2px_rgba(0,0,0,.25)]',
          animate === 'in'
            ? 'animate-[fadeIn_0.3s_ease-out]'
            : 'animate-[fadeOut_0.3s_ease-in]',
        )}
      >
        {text}
      </div>
    </Modal>
  )
}

export function toast(text: string, duration?: number) {
  const hide = show(
    <Toast text={text} duration={duration || 2000} onHide={() => hide()} />,
  )
  return hide
}

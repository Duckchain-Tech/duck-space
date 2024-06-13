import { twMerge } from 'tailwind-merge'

import Image from 'next/image'

import ImgClose from './images/close.png'
import ImgSubmit_bg from './images/submit_bg.png'

interface DialogType {
  open?: boolean
  isHiddenClose?: boolean
  closeClassName?: string
  className?: string
  onClose?: () => void
  children?: React.ReactNode
}

export function Dialog(props: DialogType) {
  const { open, children, onClose, isHiddenClose, className, closeClassName } =
    props

  return (
    <div
      className={twMerge(
        'invisible fixed left-0 top-0 z-40 h-screen w-screen opacity-0 transition-all',
        open && 'visible opacity-100',
        className,
      )}
    >
      <div className="fixed left-0 top-0 -z-10 h-screen w-screen bg-black/60" />

      <div
        className={twMerge(
          'absolute left-1/2 top-1/2 h-auto w-[20.25rem] -translate-x-1/2 -translate-y-1/2 rounded-xl border  border-yellow bg-[#0D0C00] p-6 transition-all',
        )}
      >
        <div
          className={twMerge(
            'relative z-20 flex justify-end',
            isHiddenClose && 'hidden',
            closeClassName,
          )}
        >
          <Image
            src={ImgClose}
            alt=""
            className="absolute -right-7 -top-7 w-6 cursor-pointer select-none"
            onClick={onClose}
          />
        </div>
        {children}
      </div>
    </div>
  )
}
export function SubmitDialog(props: DialogType) {
  const { open, children, onClose, isHiddenClose, className, closeClassName } =
    props

  return (
    <div
      className={twMerge(
        'invisible fixed left-0 top-0 z-40 h-screen w-screen opacity-0 transition-all',
        open && 'visible opacity-100',
        className,
      )}
    >
      <div className="fixed left-0 top-0 -z-10 h-screen w-screen bg-black/60" />

      <div
        className={twMerge(
          'absolute left-1/2 top-1/2  -translate-x-1/2 -translate-y-1/2  p-6 transition-all',
        )}
      >
        <Image
          src={ImgSubmit_bg}
          alt=""
          className="absolute -top-[4.5rem] left-0 right-0 z-10 w-full px-6 md:-top-[9.5rem]"
        />
        <div className="relative z-20 h-auto w-[20.25rem] overflow-hidden rounded-2xl bg-[#222222] md:w-[596px] ">
          <div
            className={twMerge(
              'relative z-20 flex justify-end',
              closeClassName,
            )}
          >
            <Image
              src={ImgClose}
              alt=""
              className="absolute right-2 top-2 z-30 w-6 cursor-pointer select-none"
              onClick={onClose}
            />
          </div>
          {children}
        </div>
      </div>
    </div>
  )
}

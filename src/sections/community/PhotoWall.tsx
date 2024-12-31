'use client'
import { useEffect, useRef } from 'react'

export default function PhotoWall({
  images1,
  images2,
}: {
  images1: string[]
  images2: string[]
}) {
  const topRef = useRef<HTMLDivElement>(null)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const scrollContainer = (
      ref: HTMLDivElement,
      direction: 'left' | 'right',
      baseSpeed = 1,
      slowSpeed = 0.3,
    ) => {
      let animationFrameId: number
      let currentSpeed = baseSpeed
      let isPaused = false

      const scroll = () => {
        if (!ref || isPaused) {
          animationFrameId = requestAnimationFrame(scroll)
          return
        }

        const maxScroll = ref.scrollWidth / 2

        if (direction === 'left') {
          ref.scrollLeft =
            ref.scrollLeft >= maxScroll ? 0 : ref.scrollLeft + currentSpeed
        } else {
          ref.scrollLeft =
            ref.scrollLeft <= 0 ? maxScroll : ref.scrollLeft - currentSpeed
        }

        animationFrameId = requestAnimationFrame(scroll)
      }

      const handleEnter = () => {
        currentSpeed = slowSpeed
      }

      const handleLeave = () => {
        currentSpeed = baseSpeed
      }

      const pause = () => {
        isPaused = true
      }
      const resume = () => {
        isPaused = false
      }

      ref.addEventListener('mouseenter', handleEnter)
      ref.addEventListener('mouseleave', handleLeave)
      ref.addEventListener('touchstart', pause)
      ref.addEventListener('touchend', resume)

      animationFrameId = requestAnimationFrame(scroll)

      return () => {
        cancelAnimationFrame(animationFrameId)
        ref.removeEventListener('mouseenter', handleEnter)
        ref.removeEventListener('mouseleave', handleLeave)
        ref.removeEventListener('touchstart', pause)
        ref.removeEventListener('touchend', resume)
      }
    }

    const clearTop = scrollContainer(topRef.current!, 'left', 0.8, 0.3)
    const clearBottom = scrollContainer(bottomRef.current!, 'right', 0.8, 0.3)

    return () => {
      clearTop?.()
      clearBottom?.()
    }
  }, [])

  return (
    <div className="relative z-20 mb-5 w-full space-y-5 overflow-hidden">
      {/* Top row - scroll to left */}

      {/* Bottom row - scroll to right */}
      <div
        ref={topRef}
        className="scrollbar-hide relative hidden w-full overflow-x-scroll whitespace-nowrap"
      >
        <div className="inline-flex">
          {[...images1, ...images1, ...images1].map((img, i) => (
            <img
              key={`bottom-${i}`}
              src={img}
              alt=""
              className="mx-2 h-[148px] w-auto rounded-md object-cover"
            />
          ))}
        </div>
      </div>
      <div
        ref={bottomRef}
        className="scrollbar-hide relative w-full overflow-x-scroll whitespace-nowrap"
      >
        <div className="inline-flex gap-5">
          {[...images1, ...images1, ...images1].map((img, i) => (
            <img
              key={`bottom-${i}`}
              src={img}
              alt=""
              className="pointer-events-none h-[184px] w-auto rounded-md object-cover"
            />
          ))}
        </div>
      </div>
    </div>
  )
}

'use client'

import { useEffect, useRef } from 'react'

export default function PhotoWallDown({
  images1,
  images2,
}: {
  images1: string[]
  images2: string[]
}) {
  const containerRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    const content = contentRef.current
    if (!container || !content) return

    let translateX = 0
    let currentSpeed = 0.6
    let loopWidth = 0
    let rafId: number

    const updateLoopWidth = () => {
      loopWidth = content.scrollWidth / 2
    }

    const startAnimation = () => {
      const step = () => {
        translateX += currentSpeed
        if (translateX >= loopWidth) {
          translateX = 0
        }

        content.style.transform = `translateX(-${translateX}px)`
        rafId = requestAnimationFrame(step)
      }

      cancelAnimationFrame(rafId)
      step()
    }

    const handleEnter = () => {
      currentSpeed = 0.3
    }

    const handleLeave = () => {
      currentSpeed = 0.6
    }

    container.addEventListener('mouseenter', handleEnter)
    container.addEventListener('mouseleave', handleLeave)

    const imgs = Array.from(content.querySelectorAll('img'))
    Promise.all(
      imgs.map((img) =>
        img.complete
          ? Promise.resolve(true)
          : new Promise((res) => {
              img.onload = () => res(true)
              img.onerror = () => res(false)
            }),
      ),
    ).then(() => {
      updateLoopWidth()
      startAnimation()
    })

    return () => {
      cancelAnimationFrame(rafId)
      container.removeEventListener('mouseenter', handleEnter)
      container.removeEventListener('mouseleave', handleLeave)
    }
  }, [images2])

  return (
    <div ref={containerRef} className="relative z-20 w-full overflow-hidden">
      <div
        ref={contentRef}
        className="scroll-content flex gap-5 will-change-transform"
      >
        {[...images2, ...images2].map((src, i) => (
          <img
            key={i}
            src={src}
            alt=""
            className="pointer-events-none h-[184px] w-auto rounded-md object-cover"
          />
        ))}
      </div>
    </div>
  )
}

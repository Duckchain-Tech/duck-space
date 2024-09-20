'use client'
import { ReactNode, useEffect, useRef, useState } from 'react'

type Direction = 'top' | 'bottom' | 'left' | 'right'

export function FadeInCard({
  children,
  delay = 0,
  className = '',
  direction = 'bottom',
}: {
  children: ReactNode
  delay?: number
  className?: string
  direction?: Direction
}) {
  const ref = useRef<HTMLDivElement | null>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setVisible(true), delay)
        }
      },
      { threshold: 0.2 },
    )

    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [delay])

  const directionOffsetMap: Record<Direction, string> = {
    top: 'translate-y-[-120px]',
    bottom: 'translate-y-[120px]',
    left: 'translate-x-[-120px]',
    right: 'translate-x-[120px]',
  }

  const hiddenState = `opacity-0 scale-75 ${directionOffsetMap[direction]}`
  const visibleState = 'opacity-100 scale-100 translate-x-0 translate-y-0'

  return (
    <div
      ref={ref}
      className={`transform transition-all duration-[700ms] ease-out ${visible ? visibleState : hiddenState} ${className}`}
    >
      {children}
    </div>
  )
}

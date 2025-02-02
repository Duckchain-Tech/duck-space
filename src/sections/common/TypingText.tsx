'use client'
import { useEffect, useRef, useState } from 'react'

export function TypingText({
  text,
  speed = 50,
  className = '',
}: {
  text?: string
  speed?: number
  className?: string
}) {
  const safeText = text ?? ''
  const [displayedText, setDisplayedText] = useState('')
  const [startTyping, setStartTyping] = useState(false)
  const ref = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
          setStartTyping(true)
          observer.disconnect()
        }
      },
      {
        threshold: [0.5], // 50%
      },
    )

    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!startTyping) return

    let i = 0
    let cancelled = false

    function typeNext() {
      if (cancelled || i >= safeText.length) return
      const nextChar = safeText[i]
      if (nextChar === undefined) return

      setDisplayedText((prev) => prev + nextChar)
      i++
      setTimeout(typeNext, speed)
    }

    const timer = setTimeout(typeNext, speed)

    return () => {
      cancelled = true
      clearTimeout(timer)
    }
  }, [startTyping, safeText, speed])

  return (
    <p ref={ref} className={className}>
      {displayedText}
    </p>
  )
}

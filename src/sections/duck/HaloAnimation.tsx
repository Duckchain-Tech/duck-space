import React, { useEffect, useRef, useState } from 'react'
import { twMerge } from 'tailwind-merge'

interface FrameSequencePlayerProps {
  href: string
  label: string
  type?: string
  length: number
  className?: string
  fps?: number
  loop?: boolean
  isPlaying?: boolean
  onEnd?: () => void
  delay?: number
  style?: React.CSSProperties
}

const imageCache = new Map<string, HTMLImageElement>()

const FrameSequencePlayer: React.FC<FrameSequencePlayerProps> = ({
  href,
  label,
  length,
  type,
  className,
  fps = 24,
  loop = true,
  isPlaying = true,
  onEnd,
  delay = 0,
  style = {},
}) => {
  const [frameIndex, setFrameIndex] = useState(0)
  const [isReady, setIsReady] = useState(false)
  const [isDelayed, setIsDelayed] = useState(delay === 0)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)
  const delayRef = useRef<NodeJS.Timeout | null>(null)

  const frames = Array.from(
    { length },
    (_, i) => `${href}${label}${i + 1}.${type ? type : 'png'}`,
  )
  if (loop && frames.length > 1) {
    frames.push(frames[0])
  }

  useEffect(() => {
    const src = frames[0]
    if (imageCache.has(src)) {
      setIsReady(true)
    } else {
      const img = new Image()
      img.src = src
      img.onload = () => {
        imageCache.set(src, img)
        setIsReady(true)
      }
    }
  }, [frames])

  useEffect(() => {
    if (delay > 0) {
      delayRef.current = setTimeout(() => {
        setIsDelayed(true)
      }, delay)
    }
    return () => {
      if (delayRef.current) clearTimeout(delayRef.current)
    }
  }, [delay])

  useEffect(() => {
    if (!isPlaying || !isReady || !isDelayed || frames.length === 0) return

    frames.forEach((src) => {
      if (!imageCache.has(src)) {
        const img = new Image()
        img.src = src
        img.onload = () => {
          imageCache.set(src, img)
        }
      }
    })

    intervalRef.current = setInterval(() => {
      setFrameIndex((prev) => {
        const next = prev + 1
        if (next >= frames.length - 1) {
          if (loop) return 0
          clearInterval(intervalRef.current!)
          onEnd?.()
          return prev
        }
        return next
      })
    }, 1000 / fps)

    return () => {
      clearInterval(intervalRef.current!)
    }
  }, [isPlaying, isReady, isDelayed, frames, fps, loop, onEnd])

  if (!isReady || !isDelayed) return null

  return (
    <img
      src={frames[frameIndex]}
      alt=""
      className={twMerge(
        'pointer-events-none mb-0.5 w-[174px] select-none',
        className,
      )}
      style={style}
    />
  )
}

export default FrameSequencePlayer

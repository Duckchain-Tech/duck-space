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


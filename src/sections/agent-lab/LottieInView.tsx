'use client'
import { useEffect, useRef } from 'react'
import lottie, { AnimationItem } from 'lottie-web'

export function LottieInView({ href }: { href: string }) {
  const box = useRef<HTMLDivElement>(null)
  const anim = useRef<AnimationItem | null>(null)

  useEffect(() => {
    if (!box.current) return
    anim.current = lottie.loadAnimation({
      container: box.current,
      renderer: 'svg',
      loop: true,
      autoplay: false,
      path: href,
    })

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!anim.current) return
        if (entry.isIntersecting) anim.current.play()
        else anim.current.pause()
      },
      { threshold: 0.2 },
    )
    io.observe(box.current)

    return () => {
      io.disconnect()
      anim.current?.destroy()
    }
  }, [href])

  return <div ref={box} className="h-full w-full" />
}

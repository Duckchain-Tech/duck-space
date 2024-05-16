'use client'
import { ReactNode, useEffect, useRef, useState } from 'react'

export function ZoomInCard({
  children,
  id,
  className = '',
  delay = 0,
  onClick,
}: {
  children: ReactNode
  className?: string
  id?: string
  delay?: number
  onClick?: () => void
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setVisible(true), delay)
        }
      },
      { threshold: 0.3 },
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [delay])

  return (
    <div
      id={id}
      ref={ref}
      className={`${
        visible
          ? 'animate__animated animate__zoomIn animate__fast'
          : 'opacity-0'
      } ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  )
}

export function FadeInRight({
  children,
  id,
  className = '',
  delay = 0,
  onClick,
}: {
  children: ReactNode
  className?: string
  id?: string
  delay?: number
  onClick?: () => void
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setVisible(true), delay)
        }
      },
      { threshold: 0.5 },
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [delay])

  return (
    <div
      id={id}
      ref={ref}
      className={`${
        visible
          ? 'animate__animated animate__fadeInRight animate__fast'
          : 'opacity-0'
      } ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  )
}

export function FadeInLeft({
  children,
  id,
  className = '',
  delay = 0,
  onClick,
}: {
  children: ReactNode
  className?: string
  id?: string
  delay?: number
  onClick?: () => void
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setVisible(true), delay)
        }
      },
      { threshold: 0.5 },
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [delay])

  return (
    <div
      id={id}
      ref={ref}
      className={`${
        visible
          ? 'animate__animated animate__fadeInTopRight animate__fast'
          : 'opacity-0'
      } ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  )
}
export function FadeInTopLeft({
  children,
  id,
  className = '',
  delay = 0,
  onClick,
}: {
  children: ReactNode
  className?: string
  id?: string
  delay?: number
  onClick?: () => void
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setVisible(true), delay)
        }
      },
      { threshold: 0.5 },
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [delay])

  return (
    <div
      id={id}
      ref={ref}
      className={`${
        visible
          ? 'animate__animated animate__fadeInTopLeft animate__fast'
          : 'opacity-0'
      } ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  )
}
export function FadeInTopRight({
  children,
  id,
  className = '',
  delay = 0,
  onClick,
}: {
  children: ReactNode
  className?: string
  id?: string
  delay?: number
  onClick?: () => void
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setVisible(true), delay)
        }
      },
      { threshold: 0.5 },
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [delay])

  return (
    <div
      id={id}
      ref={ref}
      className={`${
        visible
          ? 'animate__animated animate__fadeInTopLeft animate__fast'
          : 'opacity-0'
      } ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  )
}
export function FadeInUp({
  children,
  id,
  className = '',
  delay = 0,
  onClick,
}: {
  children: ReactNode
  className?: string
  id?: string
  delay?: number
  onClick?: () => void
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setVisible(true), delay)
        }
      },
      { threshold: 0.5 },
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [delay])

  return (
    <div
      id={id}
      ref={ref}
      className={`${
        visible
          ? 'animate__animated animate__fadeInUp animate__fast'
          : 'opacity-0'
      } ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  )
}
export function SlideInLeft({
  children,
  id,
  className = '',
  delay = 0,
  onClick,
}: {
  children: ReactNode
  className?: string
  id?: string
  delay?: number
  onClick?: () => void
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setVisible(true), delay)
        }
      },
      { threshold: 0.5 },
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [delay])

  return (
    <div
      id={id}
      ref={ref}
      className={`${
        visible
          ? 'animate__animated animate__slideInLeft animate__fast'
          : 'opacity-0'
      } ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  )
}
export function SlideInRight({
  children,
  id,
  className = '',
  delay = 0,
  onClick,
}: {
  children: ReactNode
  className?: string
  id?: string
  delay?: number
  onClick?: () => void
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setVisible(true), delay)
        }
      },
      { threshold: 0.5 },
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [delay])

  return (
    <div
      id={id}
      ref={ref}
      className={`${
        visible
          ? 'animate__animated animate__slideInRight animate__fast'
          : 'opacity-0'
      } ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  )
}

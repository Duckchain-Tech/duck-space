import { useState, useEffect } from 'react'

export const RATE_STEP = 0.125

export function useScroll() {
  const [position, setPosition] = useState({
    y: 0,
    height: 0,
    rate: 0,
  })
  function updatePosition() {
    const y = window.pageYOffset
    const height =
      document.documentElement.scrollHeight -
      document.documentElement.clientHeight

    setPosition({
      y,
      height,
      rate: y / height,
    })
  }

  useEffect(
    () => {
      window.addEventListener('scroll', updatePosition)
      updatePosition()

      return () => {
        window.removeEventListener('scroll', updatePosition)
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  )

  return position
}

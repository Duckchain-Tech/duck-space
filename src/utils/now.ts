import { useEffect, useState } from 'react'

export const useNow = (isRunning = true) => {
  const [now, setNow] = useState(Date.now())

  useEffect(() => {
    if (isRunning) {
      let id: number = 0
      const tick = () => {
        const _now = Date.now()
        const _timeout = 1000 - (_now % 1000)
        setNow(_now)
        id = window.setTimeout(tick, _timeout)
      }
      tick()
      return () => window.clearTimeout(id)
    }
  }, [isRunning])

  return now
}

// export const useTimerNow = (isRunning = true) => {
//   const [now, setNow] = useState(Date.now())

//   useEffect(() => {
//     if (isRunning) {
//       const id = setInterval(() => setNow(Date.now()), 11)
//       return () => clearInterval(id)
//     }
//   }, [isRunning])

//   return now
// }

// export const useFrameNow = (isRunning = true) => {
//   const [now, setNow] = useState(Date.now())

//   useEffect(() => {
//     if (isRunning) {
//       let raf: null | number = null
//       const tick = () => {
//         if (raf) {
//           setNow(Date.now())
//           window.requestAnimationFrame(tick)
//         }
//       }
//       raf = window.requestAnimationFrame(tick)
//       return () => {
//         raf = null
//       }
//     }
//   }, [isRunning])

//   return now
// }

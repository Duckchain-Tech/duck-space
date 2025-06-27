'use client'

// import { useEffect } from 'react'

// import * as entryAnimation from '@/utils/entry'

import Header from '@/sections/common/Header'
import Background from '@/sections/home/Background'
import Masthead from '@/sections/home/Masthead'
import Tons from '@/sections/home/Tons'
import Spacecraft from '@/sections/home/Spacecraft'
import Cloud from '@/sections/home/Cloud'
import Airship from '@/sections/home/Airship'
import Friends from '@/sections/home/Friends'

export default function Home() {
  // useEffect(() => {
  //   entryAnimation.watch({
  //     wrapElem: document.getElementById('page-home'),
  //     animateClassName: 'animation',
  //   })

  //   return () => {
  //     entryAnimation.clear()
  //   }
  // }, [])

  return (
    <div
      className="relative bg-gradient-to-b from-[#15142A] from-[35%] via-[#458AD4] via-[55%] to-[#629EDE] font-BakbakOne text-white"
      id="page-home"
    >
      <Header />

      <div className="relative">
        <Background />
        <Masthead />
        <Tons />
        <Spacecraft />
        <Cloud />
        <Airship />
        <Friends />
      </div>
    </div>
  )
}

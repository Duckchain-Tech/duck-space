'use client'

import Header from '@/sections/common/Header'
import Footer from '@/sections/common/Footer'
import Masthead from '@/sections/events/Masthead'
import Partners from '@/sections/events/Partners'

export default function Events() {
  return (
    <div className="bg-[#F7FFC8] font-Exo2">
      <Header />

      <Masthead />
      <Partners />

      <Footer appearance="simple" />
    </div>
  )
}

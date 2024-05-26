'use client'

import Header from '@/sections/common/Header'
import Footer from '@/sections/common/Footer'
import Masthead from '@/sections/duck/index'
import Yield from '@/sections/duck/Yield'
import Utility from '@/sections/duck/Utility'
import Trade from '@/sections/duck/Trade'

export default function Duck() {
  return (
    <div className="bg-[#15142A] font-Exo2">
      <Header />

      <Masthead />

      <Yield />

      <Utility />

      <Trade />
      <Footer appearance="normal" />
    </div>
  )
}

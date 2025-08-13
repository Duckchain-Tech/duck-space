'use client'

import Header from '@/sections/common/Header'
import Footer from '@/sections/common/Footer'
import Masthead from '@/sections/community/index'
import CommunitySnapshots from '@/sections/community/CommunitySnapshots'
import AmbassadorProgram from '@/sections/community/AmbassadorProgram'
import New from '@/sections/community/New'

export default function Community() {
  return (
    <div className="bg-[#15142A] font-Exo2">
      <Header />

      <Masthead />
      <CommunitySnapshots />
      <AmbassadorProgram />
      <New />

      <Footer appearance="normal" />
    </div>
  )
}

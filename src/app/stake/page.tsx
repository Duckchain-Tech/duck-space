'use client'

import Header from '@/sections/common/Header'
// import Footer from '@/sections/common/Footer'
import StakeBackground from '@/sections/stake/StakeBg'
import StakeContent from '@/sections/stake/StakeContent'
import StakeRecords from '@/sections/stake/StakeRecords'

export default function Airdrop() {
  return (
    <div className="relative flex h-screen w-full flex-col bg-[#0D0C00] font-Exo2">
      <Header />
      <StakeBackground />
      <div className="h-screen overflow-y-auto">
        <StakeContent />

        <StakeRecords />
      </div>
      {/* <Footer
        appearance="simple"
        className="fixed bottom-0 hidden w-full md:block"
      /> */}
    </div>
  )
}

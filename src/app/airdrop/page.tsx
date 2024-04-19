'use client'
import Header from '@/sections/common/Header'
import Footer from '@/sections/common/Footer'
import AirdropBg from '@/sections/airdrop/AirdropBg'
import AirdropContent from '@/sections/airdrop/AirdropSection'

export default function Airdrop() {
  return (
    <div className="relative flex h-screen w-full flex-col  bg-[#0D0C00]  font-Exo2">
      <Header />
      <AirdropBg />
      <AirdropContent />
      {/* <Footer appearance="simple" className="fixed bottom-0 w-full" /> */}
    </div>
  )
}

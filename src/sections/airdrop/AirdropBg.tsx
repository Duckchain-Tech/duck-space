import Image from 'next/image'

import ImgAirdrop from './images/airdrop_bg.png'
export default function AirBackground() {
  return (
    <section className="absolute left-0 top-[60px] w-full overflow-hidden md:top-0">
      <Image
        src={ImgAirdrop}
        alt=""
        className="min-h-screen w-full object-cover object-center"
      />
    </section>
  )
}

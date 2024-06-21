import Image from 'next/image'

import ImgStakeBg from './images/stake_bg.png'
export default function StakeBackground() {
  return (
    <section className="absolute left-0 top-0 w-full">
      <Image
        src={ImgStakeBg}
        alt=""
        className="h-screen w-full object-cover object-center"
      />
    </section>
  )
}

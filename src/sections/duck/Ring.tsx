import Image from 'next/image'

import ImgRing1 from './images/ring1.png'
import ImgRing2 from './images/ring2.png'
import ImgRing3 from './images/ring3.png'
import ImgRing4 from './images/ring4.png'

import InnerRing1 from './images/innerRing1.png'
import InnerRing2 from './images/innerRing2.png'
import InnerRing3 from './images/innerRing3.png'
import InnerRing4 from './images/innerRing4.png'
import FrameSequencePlayer from './HaloAnimation'

import ImgBg from './images/ring_bg.png'

export default function CircularImageRing({
  hovered,
  setHovered,
}: {
  hovered: number
  setHovered: (e: number) => void
}) {
  return (
    <div
      className="relative h-[320px] max-h-[320px] w-[320px] max-w-[320px] bg-contain bg-[right_top] bg-repeat md:bg-auto"
      style={{ backgroundImage: `url(${ImgBg.src})` }}
    >
      <Image
        src={ImgRing1}
        alt=""
        className="transation-all relative cursor-pointer transition-all duration-300 hover:scale-[1.02]"
        onMouseEnter={() => setHovered(1)}
        onMouseLeave={() => setHovered(0)}
      />
      <Image
        src={ImgRing2}
        alt=""
        className="transation-all absolute right-0 top-[128px] w-[40px] cursor-pointer transition-all duration-300 hover:z-30 hover:scale-[1.2]"
        onMouseEnter={() => setHovered(4)}
        onMouseLeave={() => setHovered(0)}
      />
      <Image
        src={ImgRing3}
        alt=""
        className="transation-all absolute right-1 top-9 w-[78px] cursor-pointer transition-all duration-300 hover:z-30 hover:scale-[1.2]"
        onMouseEnter={() => setHovered(3)}
        onMouseLeave={() => setHovered(0)}
      />
      <Image
        src={ImgRing4}
        alt=""
        className="transation-all absolute right-[66px] top-0 w-[94px] cursor-pointer transition-all duration-300 hover:z-30 hover:scale-[1.2]"
        onMouseEnter={() => setHovered(2)}
        onMouseLeave={() => setHovered(0)}
      />
      <div className="absolute left-1/2 top-1/2 h-[240px] w-[240px] -translate-x-1/2 -translate-y-1/2">
        <div className="relative h-full w-full">
          <Image
            src={InnerRing1}
            alt=""
            className="transation-all absolute left-[80px] top-0 z-20 w-8 cursor-pointer transition-all duration-300 hover:z-20 hover:scale-[1.3]"
            onMouseEnter={() => setHovered(8)}
            onMouseLeave={() => setHovered(0)}
          />
          <Image
            src={InnerRing2}
            alt=""
            className="transation-all absolute -left-px top-[7px] w-[114px] cursor-pointer transition-all duration-300 hover:scale-[1.05]"
            onMouseEnter={() => setHovered(7)}
            onMouseLeave={() => setHovered(0)}
          />
          <Image
            src={InnerRing3}
            alt=""
            className="transation-all absolute -bottom-[2px] right-[10px] w-[114px] cursor-pointer transition-all duration-300 hover:z-20 hover:scale-[1.2]"
            onMouseEnter={() => setHovered(6)}
            onMouseLeave={() => setHovered(0)}
          />
          <Image
            src={InnerRing4}
            alt=""
            className="transation-all absolute -right-[1px] bottom-[68px] w-[24px] cursor-pointer transition-all duration-300 hover:z-20 hover:scale-[1.2]"
            onMouseEnter={() => setHovered(5)}
            onMouseLeave={() => setHovered(0)}
          />
          <div className="absolute left-1/2 top-1/2 flex h-[152px] w-[152px] -translate-x-1/2 -translate-y-1/2 items-center justify-center">
            <FrameSequencePlayer
              href="https://static.duckchain.io/duckCoin/"
              label="coin"
              length={71}
              fps={16}
              className="relative z-30 flex h-full w-full items-center justify-center"
            />
          </div>
        </div>
      </div>
    </div>
  )
}

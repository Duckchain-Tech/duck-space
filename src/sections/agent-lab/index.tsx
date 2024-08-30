import './index.css'

import Image from 'next/image'
import { twMerge } from 'tailwind-merge'
import dynamic from 'next/dynamic'
import { useRouter } from 'next/navigation'

import { toast } from '@/components/Modal/toast'
import { TypingText } from '../common/TypingText'
import { FadeInCard } from '../common/FadeInCard'

import FrameSequencePlayer from '../duck/HaloAnimation'

import ImgLayer1 from './images/layer1.png'
import ImgLayer2 from './images/layer2.png'
import ImgLayer2L from './images/layer2_l.png'
import ImgLayer2R from './images/layer2_r.png'
import ImgLayer3 from './images/layer3.png'
import ImgLayer4 from './images/layer4.png'
import ImgLayer5 from './images/layer5.png'

import ImgBg from './images/agent_lab_bg.png'
import ImgTel from './images/tel.png'
import ImgTrack from './images/track.png'

import ImgDuck1 from './images/duck1.png'

import SvgDoc from './images/doc.svg'
import SvgJoin from './images/join.svg'

const LottieInView = dynamic(
  () => import('./LottieInView').then((m) => m.LottieInView),
  {
    ssr: false,
    loading: () => <div style={{ width: 60, height: 78 }} />,
  },
)

function MastheadImg() {
  return (
    <div className="relative scale-50 lg:scale-[0.6] xl:scale-[0.8] 2xl:scale-100">
      <Image
        src={ImgTrack}
        alt=""
        className="animate-spin-slow mb-[200px] h-[420px] w-[500px] md:mb-0 md:mr-12 md:h-[600px] md:w-[672px]"
      />
      <div className="absolute left-1/2 top-[260px] w-[436px] -translate-x-[calc(50%+20px)] -translate-y-1/2">
        <div className="animate-duck-vertical flex flex-col items-center justify-center">
          <div className="relative">
            <Image src={ImgLayer1} alt="" className="w-[436px]" />
            <Image
              src={ImgLayer5}
              alt=""
              className="absolute -right-[36%] top-[164px] w-[274px]"
            />
          </div>
          <div className="relative z-20">
            <Image
              src={ImgLayer2}
              alt=""
              className="relative z-20 -mt-6 ml-6 w-[108px]"
            />
            <Image
              src={ImgDuck1}
              alt=""
              className="animate-ducks absolute bottom-[24%] left-[20%] z-20 w-16"
            />
            <Image
              src={ImgLayer2L}
              alt=""
              className="absolute -left-[66%] top-[28%] w-[128px]"
            />
            <div className="absolute -right-[98%] top-[28%] z-20 w-[160px]">
              <div className="relative">
                <Image src={ImgLayer2R} alt="" />
                <FrameSequencePlayer
                  href="https://static.duckchain.io/spaceship/"
                  label="spaceship"
                  length={49}
                  fps={16}
                  className={twMerge(
                    'absolute left-[6px] top-0 z-30 w-[160px]',
                  )}
                />
              </div>
            </div>
          </div>
          <div className="-mt-[80px] ml-3 w-[108px] overflow-hidden">
            <Image src={ImgLayer3} alt="" className="w-[180px] object-center" />
          </div>
          <div className="relative z-20">
            <Image
              src={ImgLayer4}
              alt=""
              className="-mt-[40px] ml-6 w-[110px]"
            />
            <div className="absolute bottom-[24%] right-[10%] h-[70px] w-[60px]">
              <LottieInView href="./duck.json" />
            </div>
          </div>
        </div>
      </div>
      <div className="absolute -left-[40%] top-[10%] scale-50 md:-left-[20%] lg:-left-[30px] lg:top-[90px] lg:scale-[0.6] xl:scale-[0.8] 2xl:scale-100">
        <Image src={ImgTel} alt="" className="animate-duck w-[128px]" />
      </div>
      <FrameSequencePlayer
        href="https://static.duckchain.io/hale/"
        label="hale"
        type="webp"
        length={75}
        fps={16}
        className={twMerge(
          'absolute left-1/2 top-[280px] h-[640px] w-full -translate-x-[calc(50%+40px)] -translate-y-[calc(50%+30px)]',
        )}
      />
    </div>
  )
}
function MastheadContent() {
  return (
    <FadeInCard className="-mb-20 flex flex-col items-center px-6 text-white lg:mb-0 lg:items-start lg:px-0 lg:pl-24 2xl:pl-[120px]">
      <h2
        className={twMerge(
          'mb-4 hidden font-[BakbakOne] font-normal leading-tight lg:block',
          'md:text-[50px]',
          'xl:text-[60px]',
          '2xl:text-[70px]',
          '3xl:text-[80px]',
        )}
      >
        Telegram&apos;s
        <br />
        Chain for Living
        <br />
        AI Beings
      </h2>
      <h2
        className={twMerge(
          'mb-3 block pt-10 text-center text-[1.8rem] font-bold leading-tight lg:hidden',
          'md:text-[40px]',
        )}
      >
        Telegram&apos;s Chain
        <br />
        for Living AI Beings
      </h2>
      <TypingText
        text="The chain where AI agents live, earn, and grow."
        className="mb-6 text-center font-[Exo2] text-lg font-semibold opacity-60 lg:mb-10 lg:text-start lg:text-2xl"
      />
      <div className="flex flex-col items-center justify-start gap-4 pb-0 text-[#0D0C00] md:flex-row lg:pb-10">
        <div
          className={twMerge(
            'text-2xs flex cursor-pointer items-center justify-center gap-1 rounded-xl bg-[#FFDA00] shadow-[3px_3px_0px_0px_#0000004D] transition-all duration-300 hover:bg-[#FFB800]',
            'h-10 w-[80vw] text-xs',
            'md:h-10 md:w-[200px] md:text-[10px]',
            '2xl:h-[56px] 2xl:w-[14rem] 2xl:text-xs',
          )}
          onClick={() =>
            window.open(
              'https://diary.duckchain.io/2.-users-and-developers/2.2-duckchain-for-developers',
              '_blank',
            )
          }
        >
          <SvgDoc />
          <TypingText className="font-bold md:text-base" text="Read the Docs" />
        </div>
        <div
          className={twMerge(
            'flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-black bg-white shadow-[3px_3px_0px_0px_#0000004D] transition-all duration-300 hover:bg-[#E5E5E5]',
            'h-10 w-[80vw] text-[10px]',
            'md:h-10 md:w-[200px] md:text-[10px]',
            '2xl:h-[56px] 2xl:w-[14rem] 2xl:text-xs',
          )}
          onClick={() => toast('Coming Soon')}
        >
          <SvgJoin />
          <TypingText className="font-bold md:text-base" text="Join Waitlist" />
        </div>
      </div>
    </FadeInCard>
  )
}
export default function Masthead() {
  return (
    <div className="relative min-h-[800px] w-full overflow-hidden lg:min-h-[100dvh]">
      <Image
        src={ImgBg}
        alt=""
        fill
        priority
        className="relative z-10 object-cover object-right-top"
      />
      <div className="absolute left-0 top-[72px] z-20 flex h-full w-full flex-col items-center justify-between lg:flex-row">
        <MastheadContent />
        <MastheadImg />
      </div>
    </div>
  )
}

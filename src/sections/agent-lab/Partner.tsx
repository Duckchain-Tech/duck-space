import { useState } from 'react'
import { twMerge } from 'tailwind-merge'
import Image, { StaticImageData } from 'next/image'

import { TypingText } from '../common/TypingText'
import { ZoomInCard } from '../common/ZoomInCard'
import OpacityAndMoveAnimation from './OpacityAndMoveAnimation'
import FrameSequencePlayer from '../duck/HaloAnimation'

import SvgPoint from '../duck/images/point.svg'
import SvgPointDark from './images/point_dark.svg'

import Svgpartner1 from './images/partner1.svg'
import Svgpartner2 from './images/partner2.svg'
import Svgpartner3 from './images/partner3.svg'
import Svgpartner4 from './images/partner4.svg'
import Svgpartner5 from './images/partner5.svg'
import Svgpartner6 from './images/partner6.svg'
import Svgpartner7 from './images/partner7.svg'

import ImgAirBg from './images/air_bg.png'
import ImgAir1 from './images/air1.png'
import ImgAirL from './images/air_l.png'
import ImgAirR from './images/air_r.png'
import { toast } from '@/components/Modal/toast'

export default function Partner() {
  return (
    <div className="relative z-30 mb-8 mt-12 flex min-h-[700px] w-full flex-col items-center justify-center overflow-hidden bg-contain bg-[right_top] bg-no-repeat text-white md:mb-0 md:mt-28 lg:min-h-[100dvh]">
      <ZoomInCard className="mb-8 flex flex-col items-center justify-center gap-4 md:mb-16">
        <TypingText
          text="Ecosystem Partners"
          speed={80}
          className={twMerge(
            'text-center font-[BakbakOne] text-[1.5rem] leading-none text-white',
            'md:text-[48px]',
            'xl:text-[48px]',
            '2xl:text-[48px]',
            '3xl:text-[48px]',
          )}
        />
        <TypingText
          text="Building the AI + Web3 future with our partners"
          speed={50}
          className={twMerge(
            'font-[EXO2] text-sm font-semibold leading-none text-white/60',
            'md:text-lg',
            'xl:text-lg',
            '2xl:text-lg',
            '3xl:text-lg',
          )}
        />
      </ZoomInCard>
      <div className="container mx-5 overflow-hidden md:mx-12 xl:mx-32">
        <OpacityAndMoveAnimation direction="scale">
          <div className="flex items-center gap-4 md:gap-6">
            <div className="flex animate-mission-left items-center gap-4 md:gap-6">
              <div
                className="group flex h-[48px] min-w-[180px] cursor-pointer items-center justify-center rounded-lg border border-[#384156] bg-[#3841564D] transition-all duration-300 md:h-[120px] md:min-w-[300px]"
                onClick={() => window.open('https://x.com/flock_io', '_blank')}
              >
                <Svgpartner1 className="scale-[0.5] transition-all duration-300 group-hover:scale-[0.8] md:scale-[0.8] md:group-hover:scale-100" />
              </div>
              <div
                className="group flex h-[48px] min-w-[180px] cursor-pointer items-center justify-center rounded-lg border border-[#384156] bg-[#3841564D] transition-all duration-300 md:h-[120px] md:min-w-[300px]"
                onClick={() =>
                  window.open('https://x.com/mindnetwork_xyz', '_blank')
                }
              >
                <Svgpartner2 className="scale-[0.5] transition-all duration-300 group-hover:scale-[0.8] md:scale-[0.8] md:group-hover:scale-100" />
              </div>
              <div
                className="group flex h-[48px] min-w-[180px] cursor-pointer items-center justify-center rounded-lg border border-[#384156] bg-[#3841564D] transition-all duration-300 md:h-[120px] md:min-w-[300px]"
                onClick={() =>
                  window.open('https://twitter.com/myshell_ai', '_blank')
                }
              >
                <Svgpartner3 className="scale-[0.5] transition-all duration-300 group-hover:scale-[0.8] md:scale-[0.8] md:group-hover:scale-100" />
              </div>
              <div
                className="group flex h-[48px] min-w-[180px] cursor-pointer items-center justify-center rounded-lg border border-[#384156] bg-[#3841564D] transition-all duration-300 md:h-[120px] md:min-w-[300px]"
                onClick={() =>
                  window.open('https://x.com/carv_official', '_blank')
                }
              >
                <Svgpartner4 className="scale-[0.5] transition-all duration-300 group-hover:scale-[0.8] md:scale-[0.8] md:group-hover:scale-100" />
              </div>
              <div
                className="group flex h-[48px] min-w-[180px] cursor-pointer items-center justify-center rounded-lg border border-[#384156] bg-[#3841564D] transition-all duration-300 md:h-[120px] md:min-w-[300px]"
                onClick={() =>
                  window.open('https://x.com/SaharaLabsAI', '_blank')
                }
              >
                <Svgpartner5 className="scale-[0.5] transition-all duration-300 group-hover:scale-[0.8] md:scale-[0.8] md:group-hover:scale-100" />
              </div>
              <div
                className="group flex h-[48px] min-w-[180px] cursor-pointer items-center justify-center rounded-lg border border-[#384156] bg-[#3841564D] transition-all duration-300 md:h-[120px] md:min-w-[300px]"
                onClick={() => window.open('https://x.com/awscloud', '_blank')}
              >
                <Svgpartner6 className="scale-[0.5] transition-all duration-300 group-hover:scale-[0.8] md:scale-[0.8] md:group-hover:scale-100" />
              </div>
              <div
                className="group flex h-[48px] min-w-[180px] cursor-pointer items-center justify-center rounded-lg border border-[#384156] bg-[#3841564D] transition-all duration-300 md:h-[120px] md:min-w-[300px]"
                onClick={() => window.open('https://x.com/arbitrum', '_blank')}
              >
                <Svgpartner7 className="scale-[0.5] transition-all duration-300 group-hover:scale-[0.8] md:scale-[0.8] md:group-hover:scale-100" />
              </div>
            </div>
            <div className="flex animate-mission-left items-center gap-4 md:gap-6">
              <div
                className="group flex h-[48px] min-w-[180px] cursor-pointer items-center justify-center rounded-lg border border-[#384156] bg-[#3841564D] transition-all duration-300 md:h-[120px] md:min-w-[300px]"
                onClick={() => window.open('https://x.com/flock_io', '_blank')}
              >
                <Svgpartner1 className="scale-[0.5] transition-all duration-300 group-hover:scale-[0.8] md:scale-[0.8] md:group-hover:scale-100" />
              </div>
              <div
                className="group flex h-[48px] min-w-[180px] cursor-pointer items-center justify-center rounded-lg border border-[#384156] bg-[#3841564D] transition-all duration-300 md:h-[120px] md:min-w-[300px]"
                onClick={() =>
                  window.open('https://x.com/mindnetwork_xyz', '_blank')
                }
              >
                <Svgpartner2 className="scale-[0.5] transition-all duration-300 group-hover:scale-[0.8] md:scale-[0.8] md:group-hover:scale-100" />
              </div>
              <div
                className="group flex h-[48px] min-w-[180px] cursor-pointer items-center justify-center rounded-lg border border-[#384156] bg-[#3841564D] transition-all duration-300 md:h-[120px] md:min-w-[300px]"
                onClick={() =>
                  window.open('https://twitter.com/myshell_ai', '_blank')
                }
              >
                <Svgpartner3 className="scale-[0.5] transition-all duration-300 group-hover:scale-[0.8] md:scale-[0.8] md:group-hover:scale-100" />
              </div>
              <div
                className="group flex h-[48px] min-w-[180px] cursor-pointer items-center justify-center rounded-lg border border-[#384156] bg-[#3841564D] transition-all duration-300 md:h-[120px] md:min-w-[300px]"
                onClick={() =>
                  window.open('https://x.com/carv_official', '_blank')
                }
              >
                <Svgpartner4 className="scale-[0.5] transition-all duration-300 group-hover:scale-[0.8] md:scale-[0.8] md:group-hover:scale-100" />
              </div>
              <div
                className="group flex h-[48px] min-w-[180px] cursor-pointer items-center justify-center rounded-lg border border-[#384156] bg-[#3841564D] transition-all duration-300 md:h-[120px] md:min-w-[300px]"
                onClick={() =>
                  window.open('https://x.com/SaharaLabsAI', '_blank')
                }
              >
                <Svgpartner5 className="scale-[0.5] transition-all duration-300 group-hover:scale-[0.8] md:scale-[0.8] md:group-hover:scale-100" />
              </div>
              <div
                className="group flex h-[48px] min-w-[180px] cursor-pointer items-center justify-center rounded-lg border border-[#384156] bg-[#3841564D] transition-all duration-300 md:h-[120px] md:min-w-[300px]"
                onClick={() => window.open('https://x.com/awscloud', '_blank')}
              >
                <Svgpartner6 className="scale-[0.5] transition-all duration-300 group-hover:scale-[0.8] md:scale-[0.8] md:group-hover:scale-100" />
              </div>
              <div
                className="group flex h-[48px] min-w-[180px] cursor-pointer items-center justify-center rounded-lg border border-[#384156] bg-[#3841564D] transition-all duration-300 md:h-[120px] md:min-w-[300px]"
                onClick={() => window.open('https://x.com/arbitrum', '_blank')}
              >
                <Svgpartner7 className="scale-[0.5] transition-all duration-300 group-hover:scale-[0.8] md:scale-[0.8] md:group-hover:scale-100" />
              </div>
            </div>
          </div>
        </OpacityAndMoveAnimation>
      </div>

      <ZoomInCard
        className="mt-16 flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-white bg-none px-4 py-2 text-sm transition-all duration-300 hover:bg-[#FFFFFF1F] md:mb-[140px] md:px-6 md:py-[14px] md:text-base"
        onClick={() =>
          window.open(
            'https://diary.duckchain.io/6.-usdduck-governance-and-ecosystem-token/6.1-overview',
            '_blank',
          )
        }
      >
        <p className="text-xs leading-none md:text-base">
          Join our growing network of AI innovators
        </p>
        <SvgPoint />
      </ZoomInCard>

      <div className="relative -mt-10 mb-16 scale-[0.5] md:scale-[0.8] lg:scale-100">
        <Image
          src={ImgAirBg}
          alt=""
          className="animate-spin-slow w-[400px] opacity-80"
        />
        <div className="absolute left-1/2 top-1/2 w-fit -translate-x-1/2 -translate-y-1/2">
          <div className="relative">
            <Image src={ImgAir1} alt="" className="min-w-[568px]" />
            <Image
              src={ImgAirL}
              alt=""
              className="animate-ducks absolute -left-[64px] top-[100px] w-[84px]"
            />
            <Image
              src={ImgAirR}
              alt=""
              className="animate-ducks absolute -right-[6px] top-[160px] w-[128px]"
            />
          </div>
          <FrameSequencePlayer
            href="https://static.duckchain.io/hale/"
            label="hale_"
            type="png"
            length={35}
            fps={16}
            className={twMerge(
              'absolute -left-[50px] -top-[100px] z-30 w-full -rotate-[15deg] scale-[0.9]',
            )}
          />
        </div>
      </div>
      <TypingText
        className="lg:text-sl -mt-24 mb-6 text-center text-sm font-bold md:-mt-8 xl:text-2xl"
        text="Be the first to ship your AI dApp on Telegram."
      />
      <ZoomInCard
        className="mb-16 flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#0D0C00] bg-white px-8 py-2 text-sm transition-all duration-300 hover:opacity-80 md:px-16 md:py-3.5"
        onClick={() => toast('Coming Soon')}
      >
        <p className="text-sm font-bold leading-none text-[#0D0C00] md:text-base">
          Join Waitlist
        </p>
        <SvgPointDark />
      </ZoomInCard>
    </div>
  )
}

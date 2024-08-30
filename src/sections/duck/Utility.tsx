import { useState } from 'react'
import { twMerge } from 'tailwind-merge'
import Image from 'next/image'
import { useRouter } from 'next/navigation'

import { TypingText } from '../common/TypingText'
import { ZoomInCard } from '../common/ZoomInCard'
import Button from '@/components/Button'
import { toast } from '@/components/Modal/toast'

import ImgBg from './images/utility_bg.png'
import SvgPoint from './images/point.svg'
import ImgUtility1 from './images/utility1.png'
import ImgUtility2 from './images/utility2.png'
import ImgUtility3 from './images/utility3.png'
import ImgUtility4 from './images/utility4.png'

export default function Utility() {
  const router = useRouter()
  return (
    <div
      className="relative z-30 mt-6 flex flex-col items-center justify-center bg-cover bg-[left_top] bg-no-repeat pt-8 text-white md:mt-12"
      style={{ backgroundImage: `url(${ImgBg.src})` }}
    >
      <ZoomInCard className="mb-14 flex flex-col items-center justify-center gap-4">
        <TypingText
          text="The Token of Utility"
          speed={80}
          className={twMerge(
            'text-center text-[1.5rem] font-bold leading-none text-white',
            'md:text-[60px]',
            'xl:text-[70px]',
            '2xl:text-[80px]',
            '3xl:text-[100px]',
          )}
        />
        <TypingText
          text="Real yield today, the currency of tomorrow."
          speed={50}
          className={twMerge(
            'text-sm font-semibold leading-none text-white/60',
            'md:text-[1rem]',
            'xl:text-[1.5rem]',
            '2xl:text-[1.8rem]',
            '3xl:text-[2rem]',
          )}
        />
      </ZoomInCard>

      <div className="mb-6 grid w-[92%] grid-cols-1 gap-10 md:grid-cols-2 xl:max-w-[1200px]">
        <ZoomInCard
          className="cursor-pointer rounded-[2rem] transition-all duration-300 hover:bg-[#FFFFFF26] xl:rounded-[48px]"
          delay={100}
        >
          <Image
            src={ImgUtility1}
            alt=""
            className="-mt-px w-full rounded-[2rem]"
          />
          <div className="p-6">
            <TypingText
              className="mb-2 text-2xl font-bold leading-tight text-white"
              text="Stake. Earn. Future Airdrops."
            />
            <ZoomInCard className="mb-4 font-semibold leading-tight text-[#A1A1AA]">
              <div className="">
                <span>
                  Stake $DUCK to secure DuckChain&apos;s AI future: Earn
                </span>
                <span className="px-1 text-[#FFDA00]">40% APY</span>
                <span>+ qualify for upcoming project airdrops.</span>
              </div>
            </ZoomInCard>

            <Button
              className="h-12 w-[200px] rounded-[1rem] bg-[#FFDA00] font-bold text-black"
              onClick={() => router.push('/stake')}
            >
              Stake Now
            </Button>
          </div>
        </ZoomInCard>
        <ZoomInCard
          className="cursor-pointer rounded-[2rem] transition-all duration-300 hover:bg-[#FFFFFF26] xl:rounded-[48px]"
          delay={100}
          onClick={() => toast('Coing Soon')}
        >
          <Image
            src={ImgUtility2}
            alt=""
            className="-mt-px w-full rounded-[2rem]"
          />
          <div className="p-6">
            <TypingText
              className="mb-2 text-2xl font-bold leading-tight text-white"
              text="Governance"
            />
            <ZoomInCard className="mb-4 font-semibold leading-tight text-[#A1A1AA]">
              <div className="">
                <span>$DUCK holders can</span>
                <span className="pl-1 text-[#FFDA00]">propose</span>
                <span>,</span>
                <span className="px-1 text-[#FFDA00]">vote</span>
                <span className="">and</span>
                <span className="px-1 text-[#FFDA00]">delegate</span>
                <span>
                  —putting the community in control of DuckChain&apos;s future.
                </span>
              </div>
            </ZoomInCard>

            <Button className="h-12 w-[200px] rounded-[1rem] border border-white/40 bg-transparent font-bold text-black text-white/40">
              Coming Soon
            </Button>
          </div>
        </ZoomInCard>
        <ZoomInCard
          className="cursor-pointer rounded-[2rem] transition-all duration-300 hover:bg-[#FFFFFF26] xl:rounded-[48px]"
          delay={100}
          onClick={() => toast('Coing Soon')}
        >
          <Image
            src={ImgUtility3}
            alt=""
            className="-mt-px w-full rounded-[2rem]"
          />
          <div className="p-6">
            <TypingText
              className="mb-2 text-2xl font-bold leading-tight text-white"
              text="Gas Fees"
            />
            <ZoomInCard className="mb-4 font-semibold leading-tight text-[#A1A1AA]">
              <div className="">
                <span>$DUCK will be used for all</span>
                <span className="px-1 text-[#FFDA00]">transaction fees</span>
                <span>on DuckChain, simplifying payments.</span>
              </div>
            </ZoomInCard>

            <Button className="h-12 w-[200px] rounded-[1rem] border border-white/40 bg-transparent font-bold text-black text-white/40">
              Coming Soon
            </Button>
          </div>
        </ZoomInCard>
        <ZoomInCard
          className="cursor-pointer rounded-[2rem] transition-all duration-300 hover:bg-[#FFFFFF26] xl:rounded-[48px]"
          delay={100}
          onClick={() => toast('Coing Soon')}
        >
          <Image
            src={ImgUtility4}
            alt=""
            className="-mt-px w-full rounded-[2rem]"
          />
          <div className="p-6">
            <TypingText
              className="mb-2 text-2xl font-bold leading-tight text-white"
              text="AI Currency"
            />
            <ZoomInCard className="mb-4 font-semibold leading-tight text-[#A1A1AA]">
              <div className="">
                <span>$DUCK will be the currency for all</span>
                <span className="px-1 text-[#FFDA00]">AI services</span>
                <span>provided by DuckChain and its ecosystem.</span>
              </div>
            </ZoomInCard>

            <Button className="h-12 w-[200px] rounded-[1rem] border border-white/40 bg-transparent font-bold text-black text-white/40">
              Coming Soon
            </Button>
          </div>
        </ZoomInCard>
      </div>
      <ZoomInCard
        className="mb-10 flex cursor-pointer -scroll-mt-[240px] items-center justify-center gap-2 rounded-lg border border-white bg-none px-4 py-2 text-sm transition-all duration-300 hover:bg-[#FFFFFF1F] md:mb-[140px] md:-scroll-mt-[160px] md:px-6 md:py-[14px] md:text-base"
        onClick={() =>
          window.open(
            'https://diary.duckchain.io/6.-usdduck-governance-and-ecosystem-token/6.4-token-utility',
            '_blank',
          )
        }
        id="duck"
      >
        <p className="leading-none">Learn more about DUCK Utility</p>
        <SvgPoint />
      </ZoomInCard>
    </div>
  )
}

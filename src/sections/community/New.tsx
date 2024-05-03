import Image from 'next/image'
import SvgPoint from './images/point.svg'

import { TypingText } from '../common/TypingText'
import { ZoomInCard } from '../common/ZoomInCard'

import ImgNew1 from './images/new1.png'
import ImgNew2 from './images/new2.png'
import ImgNew3 from './images/new3.png'

export default function New() {
  return (
    <div className="mx-auto mb-20 w-[90%] text-white xl:mb-[130px] xl:w-[80%]">
      <div className="mb-6 flex items-center justify-between">
        <TypingText
          text="What's New"
          className="text-xl font-black leading-tight xl:text-[56px] 3xl:text-[64px]"
        />
        <div
          className="flex h-7 w-fit cursor-pointer items-center justify-center gap-1 rounded-lg bg-white px-4 py-1 text-black transition-all duration-300 hover:bg-[#E5E5E5] xl:h-9 xl:px-6 xl:py-2"
          onClick={() => window.open('https://duckchain.medium.com/', '_blank')}
        >
          <p className="text-smleading-tight font-bold leading-none xl:text-lg">
            Learn more
          </p>
          <SvgPoint />
        </div>
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <ZoomInCard
          className="cursor-pointer rounded-[2rem] transition-all duration-300 hover:bg-[#FFFFFF26] xl:rounded-[48px]"
          delay={100}
          onClick={() =>
            window.open(
              'https://duckchain.medium.com/duckchain-is-hiring-4693eb22244d',
              '_blank',
            )
          }
        >
          <Image
            src={ImgNew1}
            alt=""
            className="-mt-px mb-2 w-full rounded-[2rem] xl:mb-6"
          />
          <div className="px-3 pb-4 xl:pb-6">
            <TypingText
              className="mb-2 text-xs font-semibold leading-tight text-white/60 xl:text-base"
              text="JUN 24, 2025"
            />
            <TypingText
              className="text-lg font-semibold leading-tight xl:text-2xl"
              text="🚀 DuckChain is Hiring!"
            />
          </div>
        </ZoomInCard>
        <ZoomInCard
          className="cursor-pointer rounded-[2rem] transition-all duration-300 hover:bg-[#FFFFFF26] xl:rounded-[48px]"
          delay={200}
          onClick={() =>
            window.open(
              'https://duckchain.medium.com/fractionalized-fine-art-pumpkin-2-by-yayoi-kusama-just-landed-on-duckchain-86c90fc80f59',
              '_blank',
            )
          }
        >
          <Image
            src={ImgNew2}
            alt=""
            className="-mt-px mb-2 w-full rounded-[2rem] xl:mb-6"
          />
          <div className="px-3 pb-4 xl:pb-6">
            <TypingText
              className="mb-2 text-xs font-semibold leading-tight text-white/60 xl:text-base"
              text="JUN 24, 2025"
            />
            <TypingText
              className="text-lg font-semibold leading-tight xl:text-2xl"
              text="🎨 Fractionalized fine art “Pumpkin (2)” by Yayoi Kusama just landed on DuckChain!"
            />
          </div>
        </ZoomInCard>
        <ZoomInCard
          className="cursor-pointer rounded-[2rem] transition-all duration-300 hover:bg-[#FFFFFF26] xl:rounded-[48px]"
          delay={300}
          onClick={() =>
            window.open(
              ' https://duckchain.medium.com/duckchain-x-hashpower-staking-campaign-turn-your-duck-into-power-profits-and-prizes-831d63e85e78',
              '_blank',
            )
          }
        >
          <Image
            src={ImgNew3}
            alt=""
            className="-mt-px mb-2 w-full rounded-[2rem] xl:mb-6"
          />
          <div className="px-3 pb-4 xl:pb-6">
            <TypingText
              className="mb-2 text-xs font-semibold leading-tight text-white/60 xl:text-base"
              text="JUN 24, 2025"
            />
            <TypingText
              className="text-lg font-semibold leading-tight xl:text-2xl"
              text="DuckChain x HashPower Staking Campaign: Turn Your $DUCK Into Power, Profits, and Prizes"
            />
          </div>
        </ZoomInCard>
      </div>
    </div>
  )
}

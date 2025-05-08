import { useState } from 'react'
import { twMerge } from 'tailwind-merge'
import Image from 'next/image'

import { TypingText } from '../common/TypingText'
import { ZoomInCard } from '../common/ZoomInCard'

import ImgBg from './images/agents_bg.png'
import ImgAgents1 from './images/agents1.png'
import ImgAgents2 from './images/agents2.png'
import ImgAgents3 from './images/agents3.png'

import SvgPoint from '../duck/images/point.svg'

export default function Agents() {
  return (
    <div
      className="relative z-30 mb-8 flex min-h-[800px] w-full flex-col items-center justify-center overflow-hidden bg-contain bg-[right_top] bg-no-repeat text-white md:mb-0 lg:min-h-[100dvh]"
      style={{ backgroundImage: `url(${ImgBg.src})` }}
    >
      <ZoomInCard className="mb-16 flex flex-col items-center justify-center gap-4">
        <TypingText
          text="Telegram for AI Agents"
          speed={80}
          className={twMerge(
            'text-center font-[BakbakOne] text-[1.5rem] font-normal leading-none text-white',
            'md:text-[48px]',
          )}
        />
        <TypingText
          text="The perfect sandbox for agent evolution."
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
      <div className="mx-auto mb-6 grid w-full grid-cols-1 gap-6 px-6 text-white md:grid-cols-3 md:px-[40px] lg:mb-12 xl:px-[120px] 2xl:px-[200px]">
        <ZoomInCard
          className="cursor-pointer rounded-[24px] transition-all duration-300 hover:bg-[#FFFFFF26] xl:rounded-[24px]"
          delay={100}
        >
          <Image
            src={ImgAgents1}
            alt=""
            className="-mt-px mb-2 w-full rounded-[24px] xl:mb-6"
          />
          <div className="px-3 pb-4 xl:pb-6">
            <TypingText
              className="mb-2 text-base font-bold leading-tight md:text-xl xl:text-2xl"
              text="Social-Finance Convergence"
            />
            <TypingText
              className="text-sm font-semibold leading-tight text-[#A1A1AA] xl:text-base"
              text="Chat, pay, and build—all natively on Telegram. A natural playground for agents."
            />
          </div>
        </ZoomInCard>
        <ZoomInCard
          className="cursor-pointer rounded-[24px] transition-all duration-300 hover:bg-[#FFFFFF26] xl:rounded-[24px]"
          delay={200}
        >
          <Image
            src={ImgAgents2}
            alt=""
            className="-mt-px mb-2 w-full rounded-[24px] xl:mb-6"
          />
          <div className="px-3 pb-4 xl:pb-6">
            <TypingText
              className="mb-2 text-base font-bold leading-tight md:text-xl xl:text-2xl"
              text="24/7 Data Stream"
            />
            <TypingText
              className="text-sm font-semibold leading-tight text-[#A1A1AA] xl:text-base"
              text="Every message, click and payment becomes fresh training data, letting agents adapt and evolve on the fly."
            />
          </div>
        </ZoomInCard>
        <ZoomInCard
          className="cursor-pointer rounded-[24px] transition-all duration-300 hover:bg-[#FFFFFF26] xl:rounded-[24px]"
          delay={300}
        >
          <Image
            src={ImgAgents3}
            alt=""
            className="-mt-px mb-2 w-full rounded-[24px] xl:mb-6"
          />
          <div className="px-3 pb-4 xl:pb-6">
            <TypingText
              className="mb-2 text-base font-bold leading-tight md:text-xl xl:text-2xl"
              text="Massive User Pool"
            />
            <TypingText
              className="text-sm font-semibold leading-tight text-[#A1A1AA] xl:text-base"
              text="Billions of users to interact with, learn from, and serve. Agents evolve through use."
            />
          </div>
        </ZoomInCard>
      </div>
      <ZoomInCard
        className="mb-10 flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-white bg-none px-4 py-2 text-sm transition-all duration-300 hover:bg-[#FFFFFF1F] md:mb-[140px] md:px-6 md:py-[14px] md:text-base"
        onClick={() => window.open('https://diary.duckchain.io/', '_blank')}
      >
        <p className="leading-none">Learn how it works</p>
        <SvgPoint />
      </ZoomInCard>
    </div>
  )
}

import './index.css'
import { twMerge } from 'tailwind-merge'
import Image from 'next/image'

import { TypingText } from '../common/TypingText'
import { FadeInCard } from '../common/FadeInCard'

import ImgCommunityBg from './images/community_bg.png'
import SvgSatellite from './images/satellite.svg'
import SvgSpaceship from './images/spaceship.svg'
import SvgTelegram from './images/tg.svg'
import SvgX from './images/x.svg'

export default function Masthead() {
  return (
    <section className={twMerge('relative')} id="/">
      <div className="relative min-h-[760px] w-full md:min-h-[100dvh]">
        <Image
          src={ImgCommunityBg}
          alt=""
          fill
          priority
          className="object-cover object-[-60px_top] md:object-left-top"
        />

        {/* Spaceship */}
        <FadeInCard
          delay={300}
          className={twMerge(
            'absolute left-[0%] top-[10%]',
            'md:left-[2%] md:top-[32%]',
            'lg:left-[6%] lg:top-[38%]',
            '2xl:left-[6%] 2xl:top-[38%]',
            '3xl:bottom-[60%] 3xl:left-[6%]',
            'animate-duck',
          )}
        >
          <SvgSpaceship />
        </FadeInCard>

        <FadeInCard
          delay={300}
          className="absolute z-20 flex h-full w-full flex-col items-center justify-center pb-32 md:pb-0"
        >
          <TypingText
            text="Join the Community"
            speed={80}
            className="mb-4 text-center text-[2rem] font-bold leading-none text-white md:text-[70px] xl:text-[80px] 2xl:text-[80px] 3xl:text-[100px]"
          />
          <TypingText
            text="Connect, share & grow with us."
            speed={50}
            className="mb-4 text-[1.125rem] font-semibold leading-none text-white/60 md:mb-10 md:text-[1.5rem] xl:text-[1.8rem] 3xl:text-[2rem]"
          />

          <div className="flex items-center justify-center gap-4">
            <div
              className="flex h-[2.5rem] w-[9rem] cursor-pointer items-center justify-center gap-1 rounded-xl bg-[#28A7E7] shadow-[3px_3px_0px_0px_#0000004D] transition-all duration-300 hover:bg-[#50C3FA] md:h-[3.25rem] md:w-[12.875rem]"
              onClick={() => window.open('https://t.me/DuckChain_io', '_blank')}
            >
              <div className="w-6">
                <SvgTelegram />
              </div>
              <div className="text-xs font-bold md:text-base">
                Join Telegram
              </div>
            </div>
            <div
              className="flex h-[2.5rem] w-[9rem] cursor-pointer items-center justify-center gap-1 rounded-xl border-[1.5px] border-black bg-white shadow-[3px_3px_0px_0px_#0000004D] transition-all duration-300 hover:bg-[#E5E5E5] md:h-[3.25rem] md:w-[12.875rem]"
              onClick={() => window.open('https://x.com/Duck_Chain', '_blank')}
            >
              <div className="w-6">
                <SvgX />
              </div>
              <div className="text-xs font-bold md:text-base">
                Follow on Twitter
              </div>
            </div>
          </div>
        </FadeInCard>

        {/* Satellite */}
        <FadeInCard
          delay={300}
          className={twMerge(
            'absolute bottom-[32%] left-[60%]',
            'md:bottom-[32%] md:left-[50%]',
            'lg:bottom-[32%] lg:left-[30%]',
            '2xl:bottom-[22%] 2xl:left-[26%]',
            '3xl:bottom-[12%] 3xl:left-[24%]',
            'animate-duck',
          )}
        >
          <SvgSatellite />
        </FadeInCard>

        <div className="absolute -bottom-[74px] left-0 z-20 h-20 w-full bg-[#15142A]/60 backdrop-blur-[1px]"></div>
      </div>
    </section>
  )
}

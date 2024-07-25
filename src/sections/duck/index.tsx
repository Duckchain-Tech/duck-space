import './index.css'
import { twMerge } from 'tailwind-merge'
import Image from 'next/image'
import { useRouter } from 'next/navigation'

import { TypingText } from '../common/TypingText'
import { FadeInCard } from '../common/FadeInCard'

import ImgDuckBg from './images/duck_bg.png'
import ImgDuckCoin from './images/duck_coin.png'
import ImgDuckCoins from './images/duck_coins.png'
import ImgDuckShadow from './images/duck_shadow.png'
import ImgHole from './images/hole.png'

import ImgOkx from './images/okx.png'
import ImgCoingecko from './images/coingecko.png'
import FrameSequencePlayer from './HaloAnimation'

export default function Masthead() {
  const router = useRouter()
  return (
    <section className={twMerge('relative')} id="/">
      <div className="relative min-h-[760px] w-full md:min-h-[100dvh]">
        <Image
          src={ImgDuckBg}
          alt=""
          fill
          priority
          className="relative z-10 object-cover object-[calc(100%+40px)_calc(100%+140px)] md:object-right-top"
        />
        <div
          className={twMerge(
            'absolute bottom-[140px] left-[20px] w-[100px] md:w-[240px] xl:w-[380px] 2xl:w-[460px]',
            'md:bottom-[260px] md:left-[50px]',
            'lg:bottom-[56px] lg:left-[30px]',
            'xl:bottom-[48px] xl:left-[50px]',
            '2xl:bottom-[48px] 2xl:left-[100px]',
            'xll:bottom-[48px] xll:left-[100px]',
            '3xl:bottom-[48px] 3xl:left-[100px]',
            '4xl:left-[100px] 4xl:bootom-[48px]',
          )}
        >
          <div className="relative">
            <Image
              src={ImgDuckCoin}
              alt=""
              className="animate-duck relative z-20 w-full"
            />
            <Image
              src={ImgDuckShadow}
              alt=""
              className={twMerge(
                'animate-scalc absolute -left-[6%] z-20 w-[80%] opacity-20',
              )}
            />
            <FrameSequencePlayer
              href="https://static.duckchain.io/sunglasses/"
              label="sunglasses"
              length={59}
              fps={16}
              className={twMerge(
                'animate-duck absolute right-[32px] top-[8px] z-30 w-[28px]',
                'md:right-[78px] md:top-[30px] md:w-[50px]',
                'xl:right-[132px] xl:top-[48px] xl:w-[64px]',
                '2xl:right-[166px] 2xl:top-[58px] 2xl:w-[72px]',
                '3xl:right-[166px] 3xl:top-[56px] 3xl:w-[84px]',
              )}
            />
          </div>
        </div>

        <FadeInCard
          delay={300}
          className="absolute -top-[160px] z-20 flex h-full w-full flex-col items-center justify-center"
        >
          <div className="mb-4 flex items-center justify-center">
            <div className="flex h-full items-center justify-center">
              <FrameSequencePlayer
                href="https://static.duckchain.io/duckCoin/"
                label="coin"
                length={71}
                fps={16}
                className="relative z-30 flex h-12 w-12 items-center justify-center md:h-24 md:w-24 xl:h-28 xl:w-28"
              />
            </div>
            <TypingText
              text="$DUCK Token"
              speed={80}
              className={twMerge(
                'text-center text-[2rem] font-bold leading-none text-white',
                'md:text-[60px]',
                'xl:text-[70px]',
                '2xl:text-[80px]',
                '3xl:text-[100px]',
              )}
            />
          </div>

          <TypingText
            text="Your utility & governance token for AI Chain"
            speed={50}
            className={twMerge(
              'mb-4 text-sm font-semibold leading-none text-white/60 md:mb-8',
              'md:text-[1rem]',
              'xl:text-[1.5rem]',
              '2xl:text-[1.8rem]',
              '3xl:text-[2rem]',
            )}
          />

          <div className="flex flex-col items-center justify-center gap-4 md:flex-row">
            <div
              className={twMerge(
                'text-2xs flex cursor-pointer items-center justify-center gap-1 rounded-xl bg-[#FFDA00] shadow-[3px_3px_0px_0px_#0000004D] transition-all duration-300 hover:bg-[#FFB800]',
                'h-10 w-[80vw] text-xs',
                'md:h-10 md:w-[200px] md:text-[10px]',
                '2xl:h-[56px] 2xl:w-[14rem] 2xl:text-xs',
              )}
              onClick={() => router.push('/duck#duck')}
            >
              {/* <Image
                src={ImgOkx}
                className={twMerge('w-8', 'md:w-10', '2xl:w-14')}
                alt={''}
              /> */}

              <div className="font-bold md:text-base">Get $DUCK on CEXs</div>
            </div>
            <div
              className={twMerge(
                'flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-black bg-white shadow-[3px_3px_0px_0px_#0000004D] transition-all duration-300 hover:bg-[#E5E5E5]',
                'h-10 w-[80vw] text-[10px]',
                'md:h-10 md:w-[200px] md:text-[10px]',
                '2xl:h-[56px] 2xl:w-[14rem] 2xl:text-xs',
              )}
              onClick={() =>
                window.open(
                  'https://www.coingecko.com/en/coins/duckchain-token',
                  '_blank',
                )
              }
            >
              <Image
                src={ImgCoingecko}
                alt=""
                className={twMerge('w-5 md:w-6 xl:w-7')}
              />
              <div className="font-bold md:text-base">Check on Coingecko</div>
            </div>
          </div>
        </FadeInCard>

        <div
          className={twMerge(
            'absolute right-[12%] top-[480px] z-20 w-[80px] md:w-[120px] 2xl:w-[140px]',
            'md:right-[16%] md:top-[540px]',
            'lg:right-[12%] lg:top-[540px]',
            'xl:right-[10%] xl:top-[520px]',
            '2xl:right-[8%] 2xl:top-[540px]',
            '3xl:right-[8%] 3xl:top-[620px]',
            '4xl:right-[8%] 4xl:top-[800px]',
          )}
        >
          <div className="relative">
            <Image
              src={ImgDuckCoins}
              alt=""
              className="animate-ducks relative z-20 w-full"
            />
            <Image
              src={ImgDuckShadow}
              alt=""
              className="animate-scalc absolute left-[20%] w-[90%] opacity-20"
            />
          </div>
        </div>
        <Image
          src={ImgHole}
          alt=""
          className={twMerge(
            'animate-spin-slow absolute right-[40px] top-[300px] z-0 h-[240px] w-[240px] opacity-60',
            'md:right-[90px] md:top-[180px] md:h-[240px] md:w-[240px]',
            'lg:right-[100px] lg:top-[200px] lg:h-[256px] lg:w-[256px]',
            '2xl:right-[100px] 2xl:top-[220px] 2xl:h-[368px] 2xl:w-[368px]',
            '3xl:right-[150px] 3xl:top-[274px]',
          )}
        />
        <div className="absolute -bottom-[74px] left-0 z-20 h-20 w-full bg-[#15142A]/60 backdrop-blur-[1px]"></div>
      </div>
    </section>
  )
}

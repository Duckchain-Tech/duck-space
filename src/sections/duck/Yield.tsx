import { useState } from 'react'
import { twMerge } from 'tailwind-merge'
import Image from 'next/image'

import { TypingText } from '../common/TypingText'
import Clipboard from '@/components/Clipboard'
import { ZoomInCard } from '../common/ZoomInCard'
import CircularImageRing from './Ring'

import SvgTon from './images/ton.svg'
import SvgDuck from './images/duck.svg'
import SvgCopy from './images/copy.svg'
import ImgTokenSub from './images/token_sub.png'
import SvgPoint from './images/point.svg'
import ImgBg from './images/yield_bg.png'

function YieldItem({
  value,
  label,
  className,
  color,
  valueClassName,
  textClassName,
}: {
  value: number
  label: string
  className: string
  color: string
  valueClassName?: string
  textClassName?: string
}) {
  return (
    <div
      className={twMerge(
        'flex items-center justify-between transition-opacity duration-300',
        className,
      )}
    >
      <div>
        <TypingText
          className={twMerge(
            'mb-1 text-2xl font-bold leading-normal',
            valueClassName,
          )}
          text={value.toString() + '%'}
        />
        <div className="flex items-center justify-start gap-1">
          <div className={twMerge('h-5 w-5 rounded', color)}></div>
          <p className={twMerge('leading-normal', textClassName)}>{label}</p>
        </div>
      </div>
    </div>
  )
}

export default function Yield() {
  const [hovered, setHovered] = useState(0)
  return (
    <div
      className="relative z-30 mt-6 flex flex-col items-center justify-center bg-cover bg-[right_top] bg-no-repeat pt-8 text-white md:mt-12"
      style={{ backgroundImage: `url(${ImgBg.src})` }}
    >
      <ZoomInCard className="mb-16 flex flex-col items-center justify-center gap-4">
        <TypingText
          text="The Token for Community"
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
          text="A Community-Owned Economic Engine"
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
      <ZoomInCard className="mb-10 w-[92%] rounded-[24px] border border-white/10 bg-black/10 px-4 py-8 md:bg-[#384156] md:px-12 md:py-10 xl:w-full xl:max-w-[1300px] xl:px-[92px]">
        <div className="flex flex-col items-center justify-between gap-10 xl:flex-row xl:gap-[92px]">
          <CircularImageRing
            setHovered={(e: number) => setHovered(e)}
            hovered={hovered}
          />
          <div className="flex w-full flex-col items-start xl:w-auto xl:flex-grow">
            <div className="mb-6 grid w-full grid-cols-2 items-center gap-[72px]">
              <div>
                <div className="mb-0.5 flex items-baseline justify-start gap-2">
                  <TypingText
                    text="10,000,000,000"
                    className="text-base font-bold md:text-[1.5rem] xl:text-[2rem]"
                  />
                  <TypingText
                    text="(10B)"
                    className="text-[10px] leading-none text-white/80 md:text-xs"
                  />
                </div>
                <TypingText
                  className="text-sm text-white/80 xl:text-base"
                  text="Maximum Supply"
                />
              </div>
              <div>
                <TypingText
                  className="mb-0.5 flex items-end justify-start gap-2 text-base font-bold md:text-[1.5rem] xl:text-[2rem]"
                  text="5,354,878,330"
                />
                <TypingText
                  className="text-sm text-white/80 md:text-base"
                  text="Circulating Supply"
                />
              </div>
            </div>

            <div className="relative mb-4 flex w-full items-center justify-between">
              <YieldItem
                value={77}
                label="Community & Ecosystem"
                className={twMerge(
                  'rounded-xl border border-white/30 bg-[#1A2338] px-3 py-2 transition-opacity duration-300',
                  hovered === 0 || hovered === 1 || hovered > 4
                    ? 'opacity-100'
                    : 'opacity-30',
                )}
                valueClassName="md:text-2xl text-lg"
                textClassName="md:text-base text-xs to md:w-auto text-wrap break-all w-[72px]"
                color="bg-[#FF7800] md:h-5 md:w-5 h-3 w-3"
              />
              <YieldItem
                value={10}
                label="Investor"
                className={twMerge(
                  'px-2 py-1.5 md:px-3 md:py-2',
                  hovered === 0 || hovered === 2 ? 'opacity-100' : 'opacity-30',
                )}
                valueClassName="md:text-2xl text-lg"
                textClassName="md:text-base text-xs"
                color="bg-[#F2D200] md:h-5 md:w-5 h-3 w-3"
              />
              <YieldItem
                value={10}
                label="Team"
                className={twMerge(
                  'px-2 py-1.5 md:px-3 md:py-2',
                  hovered === 0 || hovered === 3 ? 'opacity-100' : 'opacity-30',
                )}
                valueClassName="md:text-2xl text-lg"
                textClassName="md:text-base text-xs"
                color="bg-[#F7E476] md:h-5 md:w-5 h-3 w-3"
              />
              <YieldItem
                value={3}
                label="Advisor"
                className={twMerge(
                  'px-2 py-1.5 md:px-3 md:py-2',
                  hovered === 0 || hovered === 4 ? 'opacity-100' : 'opacity-30',
                )}
                valueClassName="md:text-2xl text-lg"
                textClassName="md:text-base text-xs"
                color="bg-[#F9EBB2] md:h-5 md:w-5 h-3 w-3"
              />
              <Image
                src={ImgTokenSub}
                alt=""
                className={twMerge(
                  'absolute -bottom-[18px] left-6 z-[18px] h-5 w-[60px] md:left-[52px] md:w-[114px]',
                  hovered === 0 || hovered === 1 || hovered > 4
                    ? 'opacity-100'
                    : 'opacity-30',
                )}
              />
            </div>

            <div
              className={twMerge(
                'flex w-full items-center justify-between rounded-xl border border-white/30 bg-[#1A2338] px-3 py-3 transition-opacity duration-300 md:px-6 md:py-4',
                hovered === 0 || hovered === 1 || hovered > 4
                  ? 'opacity-100'
                  : 'opacity-30',
              )}
            >
              <YieldItem
                value={3}
                label="Marketing"
                className={twMerge(
                  hovered === 0 || hovered === 1 || hovered == 5
                    ? 'opacity-100'
                    : 'opacity-30',
                )}
                valueClassName="md:text-2xl text-sm"
                textClassName="md:text-base text-[10px]"
                color="bg-[#9B1400] md:h-5 md:w-5 h-3 w-3"
              />
              <YieldItem
                value={20}
                label="Ecosystem"
                className={twMerge(
                  hovered === 0 || hovered === 1 || hovered == 6
                    ? 'opacity-100'
                    : 'opacity-30',
                )}
                valueClassName="md:text-2xl text-sm"
                textClassName="md:text-base text-[10px]"
                color="bg-[#B93200] md:h-5 md:w-5 h-3 w-3"
              />
              <YieldItem
                value={50}
                label="Airdrop"
                className={twMerge(
                  hovered === 0 || hovered === 1 || hovered == 7
                    ? 'opacity-100'
                    : 'opacity-30',
                )}
                valueClassName="md:text-2xl text-sm"
                textClassName="md:text-base text-[10px]"
                color="bg-[#D75000] md:h-5 md:w-5 h-3 w-3"
              />
              <YieldItem
                value={4}
                label="Liquidity"
                className={twMerge(
                  hovered === 0 || hovered === 1 || hovered == 8
                    ? 'opacity-100'
                    : 'opacity-30',
                )}
                valueClassName="md:text-2xl text-sm"
                textClassName="md:text-base text-[10px]"
                color="bg-[#EB6400] md:h-5 md:w-5 h-3 w-3"
              />
            </div>
          </div>
        </div>
        <div className="my-6 h-px w-full bg-[#FFFFFF4D]"></div>
        <div className="mb-4 flex items-baseline justify-start gap-1">
          <TypingText
            className="font-bold md:text-2xl"
            text="Network: Multi-chain"
          />
          <TypingText
            className="text-xs text-white/80 md:text-base"
            text="(TON, DuckChain)"
          />
        </div>
        <div className="grid grid-cols-1 items-center gap-4 xl:grid-cols-2">
          <div>
            <div className="mb-2 flex items-center justify-start gap-1 font-bold">
              <TypingText text="CA" className="text-sm md:text-base" />
              <SvgTon />
              <TypingText text="TON" className="text-sm md:text-base" />
            </div>
            <div className="flex items-center justify-between rounded-xl bg-[#1A2338] px-6 py-2">
              <TypingText
                text="EQDWXjnVWheFemaAaFn-Cp4nDehvGllrXOZ8wqHm8sDEwn_c"
                className="flex-grow truncate text-xs text-white/60 md:text-base"
              />
              <Clipboard
                text="EQDWXjnVWheFemaAaFn-Cp4nDehvGllrXOZ8wqHm8sDEwn_c"
                className="cursor-pointer"
              >
                <SvgCopy />
              </Clipboard>
            </div>
          </div>
          <div>
            <div className="mb-2 flex items-center justify-start gap-1 font-bold">
              <TypingText text="CA" className="text-sm md:text-base" />
              <SvgDuck className="text-sm md:text-base" />
              <TypingText text="DuckChain" className="text-sm md:text-base" />
            </div>
            <div className="flex items-center justify-between rounded-xl bg-[#1A2338] px-6 py-2">
              <TypingText
                text="0xda65892ea771d3268610337e9964d916028b7dad"
                className="flex-grow overflow-hidden truncate text-xs text-white/60 md:text-base"
              />

              <Clipboard
                text="0xda65892ea771d3268610337e9964d916028b7dad"
                className="cursor-pointer"
              >
                <SvgCopy />
              </Clipboard>
            </div>
          </div>
        </div>
      </ZoomInCard>
      <ZoomInCard
        className="mb-10 flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-white bg-none px-4 py-2 text-sm transition-all duration-300 hover:bg-[#FFFFFF1F] md:mb-[140px] md:px-6 md:py-[14px] md:text-base"
        onClick={() =>
          window.open(
            'https://diary.duckchain.io/6.-usdduck-governance-and-ecosystem-token/6.1-overview',
            '_blank',
          )
        }
      >
        <p className="leading-none">Learn more about Tokenomics</p>
        <SvgPoint />
      </ZoomInCard>
    </div>
  )
}

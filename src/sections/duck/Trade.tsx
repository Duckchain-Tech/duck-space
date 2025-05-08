import { useState } from 'react'
import { twMerge } from 'tailwind-merge'
import Image from 'next/image'

import { TypingText } from '../common/TypingText'
import { ZoomInCard } from '../common/ZoomInCard'

import ImgTON from './images/ton.png'
import ImgDUck from './images/duck.png'
import ImgChainPoint from './images/chain_point.png'

import SvgCex1 from './images/cex1.svg'
import SvgCex2 from './images/cex2.svg'
import SvgCex3 from './images/cex3.svg'
import SvgCex4 from './images/cex4.svg'
import SvgCex5 from './images/cex5.svg'
import SvgCex6 from './images/cex6.svg'

import SvgDex1 from './images/dex1.svg'
import SvgDex2 from './images/dex2.svg'
import SvgDex3 from './images/dex3.svg'

function TradeItem({ step }: { step: number }) {
  return (
    <div className="w-full rounded-3xl border border-white/30 bg-[#384156] p-4 md:p-6 xl:p-10">
      <div className="mb-4 flex items-center justify-start gap-3 md:mb-6 md:gap-4">
        <div className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-xs font-bold text-black md:h-8 md:w-8 md:text-base">
          0{step}
        </div>
        <ZoomInCard className="flex items-center justify-start gap-1 text-lg font-bold leading-none md:text-2xl">
          <span>On</span>
          {step === 1 ? (
            <Image src={ImgTON} alt="" className="w-5" />
          ) : (
            <Image src={ImgDUck} alt="" className="w-5" />
          )}
          <span
            className={twMerge(
              step === 1 ? 'text-[#0098EA]' : 'text-[#FFDA00]',
            )}
          >
            {step == 1 ? 'TON' : 'DuckChain'}
          </span>
        </ZoomInCard>
      </div>
      <div className="mb-3 h-px w-full bg-white/40 md:mb-6"></div>
      <TypingText
        className="text-xl font-bold md:mb-1 md:text-2xl"
        text={step == 1 ? 'Where To Trade' : 'Bridge & Trade'}
      />
      <TypingText
        className="mb-4 font-bold text-white/60 md:mb-6"
        text={
          step == 1
            ? 'Major centralized exchanges and TON DEX.'
            : 'Move your $DUCK on-chain or swap directly.'
        }
      />
      <div className="mb-3 h-px w-full bg-white/40 md:mb-6"></div>
      <TypingText
        className="mb-3 text-xl font-bold text-white md:mb-4 md:text-2xl"
        text={step === 1 ? 'CEX' : 'Bridge'}
      />
      {step === 1 ? (
        <div className="mb-3 grid grid-cols-3 grid-rows-2 gap-4">
          <div
            className="group flex h-[48px] w-full cursor-pointer items-center justify-center rounded-lg bg-[#404A63] transition-all duration-300 hover:bg-[#68728B] hover:shadow-[0px_-2px_0px_0px_#FFFFFF66] md:h-[60px]"
            onClick={() =>
              window.open('https://www.okx.com/trade-spot/duck-usdt', '_blank')
            }
          >
            <SvgCex1 className="scale-[0.7] transition-all duration-300 group-hover:scale-[0.8] md:scale-[1] md:group-hover:scale-110" />
          </div>

          <div
            className="group flex h-[48px] w-full cursor-pointer items-center justify-center rounded-lg bg-[#404A63] transition-all duration-300 hover:bg-[#68728B] hover:shadow-[0px_-2px_0px_0px_#FFFFFF66] md:h-[60px]"
            onClick={() =>
              window.open('https://www.kraken.com/prices/duckchain', '_blank')
            }
          >
            <SvgCex2 className="scale-[0.7] transition-all duration-300 group-hover:scale-[0.8] md:scale-[1] md:group-hover:scale-110" />
          </div>
          <div
            className="group flex h-[48px] w-full cursor-pointer items-center justify-center rounded-lg bg-[#404A63] transition-all duration-300 hover:bg-[#68728B] hover:shadow-[0px_-2px_0px_0px_#FFFFFF66] md:h-[60px]"
            onClick={() =>
              window.open('https://www.gate.io/trade/DUCK_USDT', '_blank')
            }
          >
            <SvgCex3 className="scale-[0.7] transition-all duration-300 group-hover:scale-[0.8] md:scale-[1] md:group-hover:scale-110" />
          </div>
          <div
            className="group flex h-[48px] w-full cursor-pointer items-center justify-center rounded-lg bg-[#404A63] transition-all duration-300 hover:bg-[#68728B] hover:shadow-[0px_-2px_0px_0px_#FFFFFF66] md:h-[60px]"
            onClick={() =>
              window.open('https://www.kucoin.com/trade/DUCK-USDT', '_blank')
            }
          >
            <SvgCex4 className="scale-[0.7] transition-all duration-300 group-hover:scale-[0.8] md:scale-[1] md:group-hover:scale-110" />
          </div>
          <div
            className="group flex h-[48px] w-full cursor-pointer items-center justify-center rounded-lg bg-[#404A63] transition-all duration-300 hover:bg-[#68728B] hover:shadow-[0px_-2px_0px_0px_#FFFFFF66] md:h-[60px]"
            onClick={() =>
              window.open('https://www.bitget.com/spot/DUCKUSDT', '_blank')
            }
          >
            <SvgCex5 className="scale-[0.7] transition-all duration-300 group-hover:scale-[0.8] md:scale-[1] md:group-hover:scale-110" />
          </div>
          <div
            className="group flex h-[48px] w-full cursor-pointer items-center justify-center rounded-lg bg-[#404A63] transition-all duration-300 hover:bg-[#68728B] hover:shadow-[0px_-2px_0px_0px_#FFFFFF66] md:h-[60px]"
            onClick={() =>
              window.open(
                'https://global.hashkey.com/en-US/spot/DUCK_USDT',
                '_blank',
              )
            }
          >
            <SvgCex6 className="scale-[0.7] transition-all duration-300 group-hover:scale-[0.8] md:scale-[1] md:group-hover:scale-110" />
          </div>
        </div>
      ) : (
        <div className="mb-3 flex h-auto w-full items-center justify-center md:h-[136px]">
          <div
            className="w-full cursor-pointer rounded-2xl bg-[#404A63] px-6 py-3 transition-all duration-300 hover:bg-[#404A63]/60 md:px-12"
            onClick={() =>
              window.open('https://bridge.duckchain.io/', '_blank')
            }
          >
            <TypingText
              className="mb-2 w-full font-bold leading-none text-white/60"
              text="Bridge from"
            />
            <div className="flex items-center justify-between">
              <div className="flex items-center justify-start gap-1.5">
                <Image src={ImgTON} alt="" className="w-5 md:mr-0.5 md:w-8" />
                <TypingText
                  text="TON"
                  className="text-xl font-bold leading-none md:text-[2rem]"
                />
              </div>
              <Image src={ImgChainPoint} alt="" className="w-6 md:w-11" />
              <div className="flex items-center justify-start gap-1.5">
                <Image src={ImgDUck} alt="" className="w-5 md:mr-0.5 md:w-8" />
                <TypingText
                  text="DuckChain"
                  className="text-xl font-bold leading-none md:text-[2rem]"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="mb-3 h-px w-full bg-white/40 md:mb-6"></div>
      <TypingText
        className="mb-3 text-xl font-bold text-white md:mb-4 md:text-2xl"
        text="DEX"
      />
      <div className="mb-3 grid grid-cols-3 gap-4 md:mb-4">
        {step == 1 ? (
          <div
            className="group flex h-[48px] w-full cursor-pointer items-center justify-center rounded-lg bg-[#404A63] transition-all duration-300 hover:bg-[#68728B] hover:shadow-[0px_-2px_0px_0px_#FFFFFF66] md:h-[60px]"
            onClick={() =>
              window.open(
                'https://app.ston.fi/swap?ft=TON&tt=EQDWXjnVWheFemaAaFn-Cp4nDehvGllrXOZ8wqHm8sDEwn_c',
                '_blank',
              )
            }
          >
            <SvgDex1 className="scale-[0.7] transition-all duration-300 group-hover:scale-[0.8] md:scale-[1] md:group-hover:scale-110" />
          </div>
        ) : (
          <>
            <div
              className="group flex h-[48px] w-full cursor-pointer items-center justify-center rounded-lg bg-[#404A63] transition-all duration-300 hover:bg-[#68728B] hover:shadow-[0px_-2px_0px_0px_#FFFFFF66] md:h-[60px]"
              onClick={() =>
                window.open('https://app.camelot.exchange/', '_blank')
              }
            >
              <SvgDex2 className="scale-[0.7] transition-all duration-300 group-hover:scale-[0.8] md:scale-[1] md:group-hover:scale-110" />
            </div>
            <div
              className="group flex h-[48px] w-full cursor-pointer items-center justify-center rounded-lg bg-[#404A63] transition-all duration-300 hover:bg-[#68728B] hover:shadow-[0px_-2px_0px_0px_#FFFFFF66] md:h-[60px]"
              onClick={() =>
                window.open('https://duckswap.xyz/trade/swap', '_blank')
              }
            >
              <SvgDex3 className="scale-[0.7] transition-all duration-300 group-hover:scale-[0.8] md:scale-[1] md:group-hover:scale-110" />
            </div>
          </>
        )}
      </div>
    </div>
  )
}
export default function Trade() {
  return (
    <div className="relative z-30 mt-6 flex scroll-mt-24 flex-col items-center justify-center pt-6 text-white">
      <ZoomInCard className="mb-8 flex flex-col items-center justify-center gap-4 md:mb-16">
        <TypingText
          text="How to Get $DUCK"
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
          text="Choose your preferred way to acquire $DUCK on either"
          speed={50}
          className={twMerge(
            'text-sm font-semibold leading-none text-white/60',
            'md:text-[1rem]',
            'xl:text-[1.5rem]',
            '2xl:text-[1.8rem]',
            '3xl:text-[2rem]',
          )}
        />
        <TypingText
          text="TON Or DuckChain."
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
      <ZoomInCard className="mb-20 grid w-[92%] grid-cols-1 gap-10 md:mb-[180px] lg:grid-cols-2 xl:w-full xl:max-w-[1300px]">
        <TradeItem step={1} />
        <TradeItem step={2} />
      </ZoomInCard>
    </div>
  )
}

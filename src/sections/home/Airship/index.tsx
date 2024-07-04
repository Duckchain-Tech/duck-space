import './index.css'

import { useScroll, RATE_STEP } from '@/hooks/home/useScroll'

import { twMerge } from 'tailwind-merge'

import Image from 'next/image'
import ImgAirship from './images/airship.png'

import SvgBird1 from './images/bird-1.svg'
import SvgBird2 from './images/bird-2.svg'
import SvgBird3 from './images/bird-3.svg'

export default function Airship() {
  const position = useScroll()

  const rate5 = Math.min(1, (position.rate - RATE_STEP * 4.7) / RATE_STEP)
  const rate6 = Math.min(1, (position.rate - RATE_STEP * 5.2) / RATE_STEP)

  return (
    <section
      className={twMerge(
        'fixed left-0 top-0 z-10 h-full w-full',
        rate5 >= 0 && rate6 < 1 ? 'z-10' : 'z-0',
      )}
    >
      <div
        className={twMerge(
          'absolute left-0 top-0 w-full text-center',
          'opacity-0',
        )}
        style={
          rate5 <= 0.6
            ? {
                opacity: rate5 * 2.5,
                top: `${10 + (1 - Math.min(1, rate5 * 4)) * 50}%`,
              }
            : {
                opacity: 1 - (rate5 - 0.6) * 2.5,
                top: `${10 + (1 - Math.min(1, rate5 * 4)) * 50}%`,
              }
        }
      >
        <h1 className="mx-auto max-w-[700px] text-[30px] leading-none [text-shadow:0_4px_#000] md:text-[60px]">
          Start Your Crypto Journey with DuckChain
        </h1>
      </div>
      <div className="absolute left-0 top-1/2 w-full -translate-y-[40%] pt-[40%]">
        <Image
          className={twMerge(
            'absolute left-[23%] top-[13.31%] w-[58.194%]',
            'opacity-0',
          )}
          style={{
            opacity: rate6 <= 0 ? rate5 * 3 : 1 - rate6,
            left: `${100 - rate5 * 180}%`,
          }}
          src={ImgAirship}
          alt=""
        />
        <SvgBird1
          className={twMerge(

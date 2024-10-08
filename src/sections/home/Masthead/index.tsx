import './index.css'

import { twMerge } from 'tailwind-merge'
// import { useRouter } from 'next/navigation'

import { useScroll, RATE_STEP } from '@/hooks/home/useScroll'

import Button from '@/components/Button'

import SvgDuck from './images/duck.svg'
import SvgMeteorite1 from './images/meteorite-1.svg'
import SvgMeteorite2 from './images/meteorite-2.svg'
import SvgMeteorite3 from './images/meteorite-3.svg'
import SvgPlanet1 from './images/planet-1.svg'
import SvgPlanet2 from './images/planet-2.svg'

import SvgStar from './images/btn-star.svg'
// import SvgAirdrop from './images/btn-airdrop.svg'
import SvgJoin from './images/btn-join.svg'

export default function Masthead() {
  // const router = useRouter()
  // const onGetDuck = () => {
  //   router.push('/airdrop')
  // }

  const position = useScroll()

  const rate1 = Math.min(1, position.rate / RATE_STEP)
  const rate11 = Math.min(1, (position.rate - RATE_STEP * 0.5) / RATE_STEP)

  const opacity = 1 - rate1

  return (
    <section
      className={twMerge(
        'fixed left-1/2 top-0 h-full w-full max-w-[1440px] -translate-x-1/2',
        rate1 >= 0 && rate11 < 1 ? 'z-10' : 'z-0',
      )}
    >
      <div className="relative pt-[88%]">
        <SvgMeteorite1
          className={twMerge(
            'absolute left-[4.08%] top-[70.142%] w-[12.656%]',
            'animate-meteorite-1',
          )}
          style={{
            opacity,
            left: `${4.08 - rate1 * 10}%`,
            top: `${70.142 - rate1 * 30}%`,
          }}
        />
        <SvgMeteorite2
          className={twMerge(
            'absolute right-[10.927%] top-[27.962%] w-[10.028%]',
            'animate-meteorite-2',
          )}
          style={{
            opacity: 1 - rate1 * 3,
            right: `${10.927 - rate1 * 3 * 11}%`,
            top: `${27.962 - rate1 * 3 * 16}%`,
          }}
        />
        <SvgMeteorite3
          className={twMerge(
            'absolute right-[7.953%] top-[21.642%] w-[3.596%]',
            'animate-meteorite-3',
          )}
          style={{
            opacity: 1 - rate1 * 3,
            right: `${7.953 - rate1 * 3 * 8}%`,
            top: `${21.642 - rate1 * 3 * 14}%`,
          }}
        />
        <SvgPlanet1
          className={twMerge(
            'absolute left-[-28.976%] top-[-37.046%] w-[92.877%]',
          )}
          style={{
            opacity,
            transform: `translate(${-20 * rate1}%, ${-30 * rate1}%) translateZ(0)`,
          }}
        />
        <SvgPlanet2
          className={twMerge(
            'absolute right-[-19.502%] top-[41.153%] w-[71.162%]',
            'animate-planet-2',

import { useScroll, RATE_STEP } from '@/hooks/home/useScroll'

import { twMerge } from 'tailwind-merge'

import Image from 'next/image'
import ImgSpacecraft from './images/spacecraft.png'

export default function Spacecraft() {
  const position = useScroll()

  const rate3 = Math.min(1, (position.rate - RATE_STEP * 2.4) / RATE_STEP)
  const rate4 = Math.min(1, (position.rate - RATE_STEP * 3.5) / RATE_STEP)

  return (
    <section
      className={twMerge(
        'fixed left-0 top-1/2 w-full -translate-y-1/2 pt-[36%]',
        rate3 >= 0 && rate4 < 1 ? 'z-10' : 'z-0',
      )}
    >
      <Image

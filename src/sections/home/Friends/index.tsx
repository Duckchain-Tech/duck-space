import { useScroll, RATE_STEP } from '@/hooks/home/useScroll'

import { twMerge } from 'tailwind-merge'

import Image from 'next/image'
import ImgBg from './images/bg.png'

import SvgFriends from './images/friends.svg'
import SvgTwitter from './images/twitter.svg'
import SvgMedium from './images/medium.svg'
import SvgTelegram from './images/telegram.svg'
import SvgDoc from './images/doc.svg'
import SvgLogo from '@/sections/common/images/logo.svg'

const SOCIALS = [
  {
    icon: <SvgTwitter />,
    name: 'Twitter',
    href: 'https://x.com/Duck_Chain',
  },
  {
    icon: <SvgMedium />,
    name: 'Medium',
    href: 'https://duckchain.medium.com',
  },
  {
    icon: <SvgTelegram />,
    name: 'Telegram',
    href: 'https://t.me/DuckChainAnn',
  },
  {
    icon: <SvgDoc />,
    name: 'Doc',
    href: 'https://diary.duckchain.io/',
  },
]

export default function Friends() {
  const position = useScroll()

  const rate6 = Math.min(1, (position.rate - RATE_STEP * 5.3) / RATE_STEP)

  return (
    <section className="relative mt-[-43%]">
      <div className="mb-[-18%] w-full">
        <h1
          className={twMerge(
            'text-center text-[30px] leading-none [text-shadow:0_4px_#000] md:text-[60px]',
            'opacity-0',
          )}
          style={{
            opacity: rate6 * 1.5,
          }}
        >
          Backer And Friends
        </h1>
        <SvgFriends className="mx-auto mt-[2%] w-[83.333%]" />
      </div>
      <Image className="w-full" src={ImgBg} alt="" />
      <footer className="w-full bg-[#FFF5F0]">
        <div className="mx-auto flex w-full max-w-[1200px] justify-end gap-0 py-[1%] md:gap-4">
          {SOCIALS.map((social, index) => (
            <a
              href={social.href}
              key={index}
              className={twMerge(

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
                index % 2 === 0 ? 'mb-[4%]' : 'mt-[4%]',
                'w-[14.417%] transition-all duration-300',
                'text-center text-[#CFCFCF] hover:text-primary',
                position.rate >= 0.95 + index * 0.015
                  ? 'opacity-100'
                  : 'opacity-0',
              )}
            >
              {social.icon}
            </a>
          ))}
        </div>
        <div className="mx-auto max-w-[1200px] px-4 font-Exo2">
          <div className="">
            <div className="flex items-center leading-[1.3]">
              <SvgLogo className="h-4 w-4 md:h-6 md:w-6" />
              <span className="ml-1 text-[16px] font-medium text-[#0D0C00] md:ml-3 md:text-[24px]">
                DuckChain
              </span>
            </div>
            <div className="text-[10px] leading-[1.6] text-[#0D0C00] text-opacity-60 md:text-[14px]">
              Bridging Telegram users into crypto via AI, EVM, and next-gen
              tools.
            </div>
          </div>
          <hr className="my-2 border-t-[#0D0C00] opacity-[0.12] md:my-3" />
          <div className="pb-4 text-right text-[11px] font-semibold leading-[1.6] text-[#0D0C00] text-opacity-80 md:pb-5 md:text-[16px]">
            © 2026 DuckChain. All rights reserved
          </div>
        </div>
      </footer>
    </section>
  )
}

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

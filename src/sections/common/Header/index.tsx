'use client'

import { Fragment, MouseEventHandler, useEffect, useState } from 'react'
import { twMerge } from 'tailwind-merge'
import { usePathname, useRouter } from 'next/navigation'
import Link from 'next/link'

import NavBar from '@/components/NavBar'
// import I18nButton from '@/components/I18n/I18nButton'
import { toast } from '@/components/Modal/toast'

import Wallet from '@/sections/wallet/index'

import SvgLogo from '../images/logo.svg'
import SvgHome from './images/icon-home.svg'
import SvgStake from './images/icon-stake.svg'
import SvgBridge from './images/icon-bridge.svg'
import SvgEcosystem from './images/icon-ecosystem.svg'
import SvgCommunity from './images/icon-community.svg'
import SvgDeveloper from './images/icon-developer.svg'
import SvgArrow from './images/arrow.svg'
import SvgTwitter from './images/social-twitter.svg'
import SvgTelegram from './images/social-telegram.svg'
import SvgYoutube from './images/social-youtube.svg'

import SvgDuck from './images/icon-duck.svg'
import SvgDuck_h from './images/icon-duck-h.svg'
import SvgDuckHub from './images/icon-duckHub.svg'
import SvgEcosystemDirectory from './images/icon-ecosystem-directory.svg'
import SvgIncubator from './images/icon-incubator.svg'
import SvgCommunityHub from './images/icon-community-hub.svg'
import SvgEvent from './images/icon-event.svg'
import SvgAmbassadorProgram from './images/icon-ambassador-program.svg'
import SvgBlog from './images/icon-blog.svg'
import SvgDevHub from './images/icon-dev-hub.svg'
import SvgDevDocs from './images/icon-dev-doc.svg'
import SvgExplorer from './images/icon-explorer.svg'
import SvgResources from './images/icon-resources.svg'
import SvgDocumentation from './images/icon-documentation.svg'
import SvgMediaKit from './images/icon-media-kit.svg'

interface HeaderProps {
  className?: string
}

export default function Header({ className }: HeaderProps) {
  const { menuVisible, MenuTrigger, setMenuVisible } = useMenuTrigger()

  const pathname = usePathname()

  return (
    <>
      <header
        className={twMerge(
          'fixed left-0 top-0 z-40 w-full font-Exo2',
          // 'bg-[rgba(255,255,255,.1)] backdrop-blur-lg',
          className,
        )}
      >
        <div className="absolute left-0 top-0 h-full w-full bg-[rgba(255,255,255,.1)] backdrop-blur-lg"></div>
        <NavBar
          className="h-[60px] justify-between xl:h-[72px] xl:px-5"
          left={
            <div className="flex items-center">
              <a
                href="/"
                className="z-10 flex items-center text-yellow xl:mr-6"
              >
                <SvgLogo className="h-[36px] w-[36px]" />
                <span className="ml-[6px] hidden whitespace-nowrap text-[24px] leading-[1.3] md:block">
                  DuckChain
                </span>
              </a>
              <Nav menuVisible={menuVisible} />
            </div>
          }
          // center={}
          right={
            <div className="flex items-center gap-2 text-white xl:gap-4">
              {/* <I18nButton /> */}
              <Social className="hidden xl:grid" />
              {pathname === '/stake' && <Wallet />}
              {MenuTrigger}
            </div>
          }
        />
      </header>
      {/* <div className="block h-[60px] xl:hidden xl:h-[86px]"></div> */}
    </>
  )
}

interface NavItem {
  href?: string
  active?: string[]
  icon?: any
  activeIcon?: any
  name: string
  onClick?: MouseEventHandler<HTMLElement>
  children?: NavItem[]
}

interface NavProps {
  menuVisible: boolean
}

function Nav({ menuVisible }: NavProps) {
  const router = useRouter()
  const pathname = usePathname()

  const wrapJump = (href?: string, target = '_self') => {
    if (!href) return

    return () => {
      if (href.trim().match(/^https?:\/\//)) {
        window.open(href, target)
      } else {
        router.push(href)
      }
    }
  }

  const NAV_LIST: NavItem[] = [
    {
      icon: <SvgHome className="h-4" />,
      name: 'Home',
      active: ['/'],
      onClick: wrapJump('/', '_self'),
    },
    {
      icon: <SvgDuck className="h-4" />,
      activeIcon: <SvgDuck_h className="h-4" />,
      name: 'Duck',
      active: ['/duck', '/stake', '/duck-hub'],
      children: [
        {
          icon: <SvgDuckHub className="h-4" />,
          name: '$Duck Hub',
          href: '/duck',
        },
        {
          icon: <SvgStake className="h-4" />,
          name: 'Stake',
          href: '/stake',
        },
        {
          icon: <SvgBridge className="h-4" />,
          name: 'Bridge',
          onClick: wrapJump('https://bridge.duckchain.io'),
        },
      ],
    },
    {
      icon: <SvgEcosystem className="h-4" />,
      name: 'Ecosystem',
      active: ['/ecosystem', '/incubator'],
      children: [
        {
          icon: <SvgEcosystemDirectory className="h-4" />,
          name: 'Ecosystem Directory',
          href: '/ecosystem',
        },
        {
          icon: <SvgIncubator className="h-4" />,
          name: 'DuckChain Incubator',
          onClick: () => toast('Coming Soon'),
        },
      ],
    },
    {
      icon: <SvgCommunity className="h-4" />,
      name: 'Community',
      active: ['/community'],
      children: [
        {
          icon: <SvgCommunityHub className="h-4" />,
          name: 'Community Hub',
          href: '/community#community',
        },
        {
          icon: <SvgEvent className="h-4" />,
          name: 'Events',
          href: '/community#events',
        },
        {
          icon: <SvgAmbassadorProgram className="h-4" />,
          name: 'Ambassador Program',
          href: '/community#ambassador',
        },
        {
          icon: <SvgBlog className="h-4" />,
          name: 'Blog',
          onClick: wrapJump('https://duckchain.medium.com', '_blank'),
        },
      ],
    },
    {
      icon: <SvgDeveloper className="h-4" />,
      name: 'Creator Hub',
      active: ['/agent-lab'],
      children: [
        {
          icon: <SvgDevHub className="h-4" />,
          name: 'Agent Lab',
          href: '/agent-lab',
        },
        {
          icon: <SvgDevDocs className="h-4" />,
          name: 'Blueprints',
          onClick: wrapJump(
            'https://diary.duckchain.io/2.-users-and-developers/2.3-developer-hub',
            '_blank',
          ),
        },
        {
          icon: <SvgExplorer className="h-4" />,
          name: 'Explorer',
          onClick: wrapJump(
            'https://web3.okx.com/explorer/duckchain',
            '_blank',
          ),
        },
      ],
    },
    {
      icon: <SvgResources className="h-4" />,
      name: 'Resources',
      children: [
        {
          icon: <SvgDocumentation className="h-4" />,
          name: 'Documentation',
          onClick: wrapJump('https://diary.duckchain.io/', '_blank'),
        },
        {
          icon: <SvgMediaKit className="h-4" />,
          name: 'Media Kit',
          onClick: wrapJump(
            'https://drive.google.com/drive/folders/10jMvgm-N_ImmNaSeCyULmtTYiGwYks8p',
            '_blank',
          ),
        },
      ],
    },
  ]


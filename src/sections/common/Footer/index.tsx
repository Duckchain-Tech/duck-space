import { twMerge } from 'tailwind-merge'

import SvgLogo from '../images/logo.svg'
import SvgTelegram from './images/icon-telegram.svg'
import SvgMedium from './images/icon-medium.svg'
import SvgTwitter from './images/icon-twitter.svg'
import SvgDocs from './images/icon-docs.svg'

const SOCIALS = [
  {
    icon: (
      <SvgTelegram
        className={twMerge(
          'h-5 w-5 md:h-6 md:w-6',
          'group-[.simple]/appearance:md:h-8 group-[.simple]/appearance:md:w-8',
          'rounded-full bg-white text-primary',
          'group-hover/social:bg-primary group-hover/social:text-white',
        )}
      />
    ),
    name: 'Telegram',
    href: 'https://t.me/DuckChainAnn',
  },
  {
    icon: (
      <SvgTwitter
        className={twMerge(
          'h-5 w-5 md:h-6 md:w-6',
          'group-[.simple]/appearance:md:h-8 group-[.simple]/appearance:md:w-8',
          'rounded-full bg-white text-primary',
          'group-hover/social:bg-primary group-hover/social:text-white',
        )}
      />
    ),
    name: 'Twitter',
    href: 'https://x.com/Duck_Chain',
  },
  {
    icon: (
      <SvgMedium
        className={twMerge(
          'h-5 w-5 md:h-6 md:w-6',
          'group-[.simple]/appearance:md:h-8 group-[.simple]/appearance:md:w-8',
          'rounded-full bg-white text-primary',
          'group-hover/social:bg-primary group-hover/social:text-white',
        )}
      />
    ),
    name: 'Medium',
    href: 'https://duckchain.medium.com/',
  },
  {
    icon: (
      <SvgDocs
        className={twMerge(
          'h-5 w-5 md:h-6 md:w-6',
          'group-[.simple]/appearance:md:h-8 group-[.simple]/appearance:md:w-8',
          'rounded-full bg-white text-primary',
          'group-hover/social:bg-primary group-hover/social:text-white',
        )}
      />
    ),
    name: 'Docs',
    href: 'https://diary.duckchain.io/',
    onClick: () => {
      // toast('Coming Soon')
    },
  },
]

interface FooterProps {
  className?: string
  appearance?: 'normal' | 'simple'
}

export default function Footer({
  className,
  appearance = 'normal',
}: FooterProps) {
  return (
    <footer
      className={twMerge(
        'relative bg-[#272443] font-Exo2 text-white',
        'rounded-se-[30px] rounded-ss-[30px] md:rounded-se-[80px] md:rounded-ss-[80px]',
        `group/appearance ${appearance === 'simple' ? 'simple' : ''}`,
        className,
      )}
    >
      <main
        className={twMerge(
          'py-5 md:py-6',
          'group-[.simple]/appearance:md:flex group-[.simple]/appearance:md:justify-between',
          'group-[.simple]/appearance:md:py-8',
          'mx-auto w-[90%] xl:w-[84%]',
        )}
      >
        <div className="flex items-center">
          <SvgLogo className="mr-[12px] h-[36px] w-[36px] md:h-[40px] md:w-[40px]" />
          <span
            className={twMerge(
              'text-xl font-bold leading-none md:text-[24px]',
              'group-[.simple]/appearance:text-[32px]',
            )}
          >
            DuckChain
          </span>
        </div>
        <div
          className={twMerge(
            'text-sm opacity-60 md:text-lg md:leading-[38px]',
            'group-[.simple]/appearance:hidden',
          )}
        >
          A duck is quacking merrily as it swims freely in the clear river.
        </div>
        <div className="my-4 flex flex-wrap items-center gap-3 md:my-6 md:flex-nowrap md:gap-6">
          {SOCIALS.map((item) => (
            <a
              key={item.name}
              className={twMerge(
                'flex items-center rounded-xl px-3 py-2 transition-all duration-300 md:px-4 md:py-3',
                'text-xs font-semibold md:text-sm',
                'group-[.simple]/appearance:md:text-[20px]',
                'border border-[#FFFFFF1F] border-opacity-[0.12] bg-[#FFFFFF0A] bg-opacity-[0.04]',
                'cursor-pointer hover:bg-[#FFDA00] hover:text-primary',
                'group/social transition-all duration-300',
              )}
              href={item.href || undefined}
              target="_blank"
              onClick={item.onClick}
            >
              {item.icon}
              <span className="ml-3">{item.name}</span>
            </a>
          ))}
        </div>
        <div
          className={twMerge(
            'border-t border-t-[#FFFFFF1F] pt-4 text-center text-xs opacity-80 md:pt-6 md:text-right md:text-sm',
            'group-[.simple]/appearance:hidden',
          )}
        >
          © 2026 Duck Chain. All rights reserved
        </div>
      </main>
    </footer>
  )
}

import './index.css'

import { useScroll, RATE_STEP } from '@/hooks/home/useScroll'

import { twMerge } from 'tailwind-merge'

import Image from 'next/image'
import ImgDuck1 from './images/duck-1.png'
import ImgDuck2 from './images/duck-2.png'
import ImgDuck3 from './images/duck-3.png'
import ImgDuck4 from './images/duck-4.png'
import ImgDuck5 from './images/duck-5.png'

import SvgCloud1 from './images/cloud-1.svg'
import SvgCloud2 from './images/cloud-2.svg'

const INFOS = [
  {
    title: 'Fueling AI Innovation on Telegram',
    desc: (
      <>
        DuckChain enables decentralized rewards for AI-driven Web3 apps,
        fostering knowledge sharing, AI governance, AI social, and DeFAI.
      </>
    ),
  },
  {
    title: 'Bridging AI, Crypto, and Community',
    desc: (
      <>
        By merging AI with crypto, DuckChain powers AI agents for asset
        interaction, community engagement, and decentralized content creation.
      </>
    ),
  },
  {
    title: 'Telegram: The Crypto AI Hub',
    desc: (
      <>
        DuckChain transforms Telegram into the hub for AI-powered blockchain
        apps, providing infra, incentives, and seamless deployment tools.
      </>
    ),
  },
]

export default function Cloud() {
  const position = useScroll()

  const rate4 = Math.min(1, (position.rate - RATE_STEP * 3.4) / RATE_STEP)
  const rate5 = Math.min(1, (position.rate - RATE_STEP * 4) / RATE_STEP)
  const rate51 = Math.min(1, (position.rate - RATE_STEP * 4.05) / RATE_STEP)
  const rate52 = Math.min(1, (position.rate - RATE_STEP * 4.1) / RATE_STEP)
  const rate53 = Math.min(1, (position.rate - RATE_STEP * 4.15) / RATE_STEP)
  const rate54 = Math.min(1, (position.rate - RATE_STEP * 4.2) / RATE_STEP)
  const rate55 = Math.min(1, (position.rate - RATE_STEP * 4.4) / RATE_STEP)

  return (
    <section
      className={twMerge(
        'fixed left-0 top-0 w-full pt-[110%] md:pt-[38%]',
        rate4 >= 0 && rate55 < 1 ? 'z-10' : 'z-0',
      )}
      style={
        rate55 <= 0
          ? {
              opacity: rate4 * 2,
              top: `${Math.max(20, 100 - rate4 * 150)}%`,
            }
          : {
              opacity: 1 - rate55 * 2,
              top: `${Math.max(20, 100 - rate4 * 150) - rate55 * 150}%`,
            }
      }
    >
      <div
        className={twMerge(
          'absolute left-1/2 top-0 h-[90%] w-full max-w-[1200px] -translate-x-1/2',
          'flex flex-col gap-2 px-4 md:flex-row md:gap-6 md:px-0',
        )}
      >
        {INFOS.map((info, index) => (
          <div
            className={twMerge(
              'p-3 [text-shadow:0_1px_#000] md:p-6',
              'rounded-xl md:min-h-[25%]',
              'bg-gradient-to-r from-[rgba(255,255,255,.2)] to-[rgba(255,255,255,0)] md:bg-gradient-to-b',
            )}
            key={index}
          >
            <div className="text-[16px] leading-none md:text-[30px]">
              {info.title}
            </div>
            <div className="mt-2 text-[12px] leading-normal md:mt-6 md:text-[16px]">
              {info.desc}
            </div>
          </div>
        ))}
      </div>
      <div className="absolute bottom-0 left-[9.653%] w-[87.778%] pt-[21.756%]">
        <div className="absolute bottom-0 left-0 h-full w-full">
          <SvgCloud1 className="animate-cloud-1 absolute bottom-[2.7%] left-[2%] w-[87%]" />
          <SvgCloud2 className="animate-cloud-2 absolute bottom-0 left-0 z-10 w-full" />
        </div>
        <Image
          className={twMerge(
            'absolute bottom-[22%] left-[7%] w-[18.429%]',
            'opacity-0',
          )}
          style={{
            opacity: rate53 * 6,
          }}
          src={ImgDuck1}
          alt=""
        />
        <Image
          className={twMerge(
            'absolute bottom-[23%] left-[26%] w-[14.32%]',
            'opacity-0',
          )}
          style={{
            opacity: rate52 * 6,
          }}
          src={ImgDuck2}
          alt=""
        />
        <Image
          className={twMerge(
            'absolute bottom-[22%] left-[41%] w-[16.495%]',
            'opacity-0',
          )}
          style={{
            opacity: rate5 * 6,
          }}
          src={ImgDuck3}
          alt=""
        />
        <Image
          className={twMerge(
            'absolute bottom-[22%] left-[59%] w-[11.59%]',
            'opacity-0',
          )}
          style={{
            opacity: rate51 * 6,
          }}
          src={ImgDuck4}
          alt=""
        />
        <Image
          className={twMerge(
            'absolute bottom-[22%] left-[72%] w-[12.697%]',
            'opacity-0',
          )}
          style={{
            opacity: rate54 * 6,
          }}
          src={ImgDuck5}
          alt=""
        />
      </div>
    </section>
  )
}

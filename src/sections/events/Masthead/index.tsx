import { useEffect, useRef, useState } from 'react'
import { twMerge } from 'tailwind-merge'

import Button from '@/components/Button'

import SvgStar1 from './images/star-1.svg'
import SvgStar2 from './images/star-2.svg'
import SvgStar3 from './images/star-3.svg'
import SvgStar4 from './images/star-4.svg'
import SvgStar5 from './images/star-5.svg'
import SvgStar6 from './images/star-6.svg'

import SvgIcon1 from './images/icon-1.svg'
import SvgIcon2 from './images/icon-2.svg'
import SvgIcon3 from './images/icon-3.svg'

import SvgArrowLeft from './images/arrow-left.svg'

export default function Masthead() {
  const onGetNft = () => {
    window.open('https://t.me/DuckChain_bot/quack?startapp=website')
  }

  return (
    <section
      className={twMerge(
        'relative',
        'rounded-ee-[30px] rounded-es-[30px] md:rounded-ee-[100px] md:rounded-es-[100px]',
        'pb-[30px] pt-[80px] md:pb-[68px] md:pt-[120px]',
        'bg-primary',
      )}
    >
      <div>
        <SvgStar1 className="absolute right-0 top-[120px] hidden md:block" />
        <SvgStar2 className="absolute bottom-[80px] left-0 hidden md:block" />
        <SvgStar3 className="absolute bottom-[100px] right-[25%] hidden md:block" />
      </div>
      <div className="relative text-center">
        <h1 className="mb-4 font-extrabold uppercase italic leading-none">
          <span className="mr-[0.2em] block text-[40px] text-white md:inline md:text-[48px]">
            DuckChain
          </span>
          <span className="text-[45px] text-yellow md:text-[56px]">
            Testnet Events
          </span>
        </h1>
        <p className="mx-4 text-[14px] text-white text-opacity-60 md:text-[16px]">
          Seamlessly experience Web3 with Star! Collect more Duck NFTs to
          increase your chances of future airdrops!
        </p>
      </div>
      <div className="m-container relative mb-[36px] mt-[16px] gap-5 md:mt-[42px] md:flex">
        <div className="relative flex flex-1 items-center">
          <SvgStar4 className="absolute left-[60px] top-0 hidden md:block" />
          <SvgStar5 className="absolute right-0 top-0 hidden md:block" />
          <SvgStar6 className="absolute bottom-[10%] right-[14%] hidden md:block" />
          <Slider className="flex-1" />
        </div>
        <List className="md:w-[440px]" />
      </div>
      <div className="relative text-center">
        <Button
          className="h-[56px] w-[90%] rounded-[20px] bg-yellow text-lg font-bold text-primary md:h-[68px] md:w-[440px] md:text-[24px]"
          onClick={onGetNft}
        >
          Get Your Duck NFT Now!
        </Button>
      </div>
    </section>
  )
}

interface SliderProps {
  className?: string
}

function Slider({ className }: SliderProps) {
  const LIST = [
    { image: 'https://static.duckchain.io/duck/01.jpg', name: 'StarDuck' },
    { image: 'https://static.duckchain.io/duck/02.jpg', name: 'Surfing Duck' },
    { image: 'https://static.duckchain.io/duck/03.jpg', name: 'Roast Duck' },
    { image: 'https://static.duckchain.io/duck/04.jpg', name: 'OKX Explorer A' },
    {
      image: 'https://static.duckchain.io/duck/05.jpg',
      name: 'Digital Resistance',
    },
    { image: 'https://static.duckchain.io/duck/06.jpg', name: 'Nubit' },
    { image: 'https://static.duckchain.io/duck/07.jpg', name: 'OKX Explorer B' },
    { image: 'https://static.duckchain.io/duck/08.jpg', name: 'Particle' },
    { image: 'https://static.duckchain.io/duck/09.jpg', name: 'Camelot' },
    { image: 'https://static.duckchain.io/duck/10.jpg', name: 'Lumoz' },
    { image: 'https://static.duckchain.io/duck/11.jpg', name: 'Tomo' },
    { image: 'https://static.duckchain.io/duck/12.jpg', name: 'Orbiter finance' },
    { image: 'https://static.duckchain.io/duck/13.jpg', name: 'Owlto' },
    { image: 'https://static.duckchain.io/duck/14.jpg', name: 'Layerbank' },
    { image: 'https://static.duckchain.io/duck/15.jpg', name: 'Safepal' },
    { image: 'https://static.duckchain.io/duck/16.jpg', name: 'Gate Wallet' },
    { image: 'https://static.duckchain.io/duck/17.jpg', name: 'Ultiverse' },
    { image: 'https://static.duckchain.io/duck/18.jpg', name: 'Meson' },
    { image: 'https://static.duckchain.io/duck/19.jpg', name: 'TMM' },
    { image: 'https://static.duckchain.io/duck/20.jpg', name: 'Ave' },
    { image: 'https://static.duckchain.io/duck/21.jpg', name: 'XPLUS' },
    { image: 'https://static.duckchain.io/duck/22.jpg', name: 'UXUY' },
    { image: 'https://static.duckchain.io/duck/23.jpg', name: 'Mixie' },
    { image: 'https://static.duckchain.io/duck/24.jpg', name: 'Nicegram' },
  ]

  const STYLES = {
    [-2]: 'z-[1] opacity-60 scale-[0.7348485] -translate-x-[75.757576%]',
    [-1]: 'z-[2] scale-[0.8636364] -translate-x-[37.878788%]',
    0: 'z-[3]',
    1: 'z-[2] scale-[0.8636364] translate-x-[37.878788%]',
    2: 'z-[1] opacity-60 scale-[0.7348485] translate-x-[75.757576%]',
  }
  const LOCATION = Object.keys(STYLES).map((loc) =>
    parseInt(loc),
  ) as unknown as (keyof typeof STYLES)[]

  const currentRef = useRef(0)
  const [current, setCurrent] = useState(0)
  const onJump = (index: number) => {
    stop()
    currentRef.current = index
    setCurrent(index)
    loop()
  }

  const onPrev = () => {
    onJump((currentRef.current - 1 + LIST.length) % LIST.length)
  }
  const onNext = () => {
    onJump((currentRef.current + 1) % LIST.length)
  }

  const loopTimeoutRef = useRef<NodeJS.Timeout>()
  const stop = () => {
    clearTimeout(loopTimeoutRef.current)
  }
  const loop = () => {
    stop()
    loopTimeoutRef.current = setTimeout(() => {
      onNext()
    }, 3000)
  }

  useEffect(
    () => {
      loop()

      return () => {
        stop()
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  )

  return (
    <div
      className={twMerge(
        'flex h-[220px] items-center md:h-auto md:px-5',
        className,
      )}
    >
      <SvgArrowLeft
        className="relative z-10 w-[16px] cursor-pointer md:w-[28px]"
        onClick={onPrev}
      />
      <div className="relative mx-5 flex-1 pointer-events-none">
        {LIST.map((card, index) => {
          let style = 'opacity-0 scale-0'
          const loc = LOCATION.find(
            (loc) => index === (current + loc + LIST.length) % LIST.length,
          )
          if (typeof loc !== 'undefined') {
            style = STYLES[loc]
          }

          return (
            <div
              key={index}
              className={twMerge(
                'absolute left-1/2 top-1/2',
                'w-[47%] md:w-[44.04%]',
                'origin-top-left transition-all duration-500',
                style,
              )}
            >
              <div
                className={twMerge(
                  'rounded-lg border border-white border-opacity-10 bg-[#222] p-2 md:rounded-[14px] md:p-4',
                  'w-full -translate-x-1/2 -translate-y-1/2',
                )}
              >
                <div className="relative w-full pt-[100%]">
                  <img
                    className="absolute left-0 top-0 h-full w-full rounded-lg md:rounded-2xl"
                    src={card.image}
                    alt=""
                  />
                </div>
                <div className="mb-1 mt-2 line-clamp-1 text-center text-xs font-bold text-white md:my-4 md:text-2xl">
                  {card.name}
                </div>
              </div>
            </div>
          )
        })}
      </div>
      <SvgArrowLeft
        className="relative z-10 w-[16px] rotate-180 cursor-pointer md:w-[28px]"
        onClick={onNext}
      />
    </div>
  )
}

interface ListProps {
  className?: string
}

function List({ className }: ListProps) {
  const LIST = [
    {
      icon: <SvgIcon1 />,
      title: 'Event Overview',
      desc: (
        <>
          Participate in the event to
          <span className="mx-[0.2em] font-bold text-white">
            earn mint chances and obtain unique Duck NFTs.
          </span>
        </>
      ),
    },
    {
      icon: <SvgIcon2 />,
      title: 'How to Earn Mint Chances',
      desc: (
        <>
          You can earn mint chances through
          <span className="mx-[0.2em] font-bold text-white">
            depositing Star, inviting friends, or joining specific activities.
          </span>
          Early settlers will enjoy extra perks!
        </>
      ),
    },
    {
      icon: <SvgIcon3 />,
      title: 'Partner Rewards',
      desc: (
        <>
          New users via partner links may
          <span className="mx-[0.2em] font-bold text-white">
            receive rewards.
          </span>
          Participants in previous Particle and Nubit events will get NFT
          airdrops soon after the testnet event launch.
        </>
      ),
    },
  ]

  return (
    <div className={className}>
      {LIST.map((item, index) => (
        <div
          key={index}
          className="my-8 rounded-2xl bg-gradient-to-b from-[rgba(34,34,34,0.4)] to-[rgba(34,34,34,1)] pb-5 pl-6 pr-4"
        >
          <div className="inline-flex h-8 -translate-x-4 -translate-y-1/2 items-center gap-2 rounded-2xl bg-[#343434] px-4 font-semibold text-yellow">
            {item.icon}
            {item.title}
          </div>
          <div className="text-[14px] text-white text-opacity-60">
            {item.desc}
          </div>
        </div>
      ))}
    </div>
  )
}

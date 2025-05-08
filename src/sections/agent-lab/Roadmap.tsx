import { useState } from 'react'
import { twMerge } from 'tailwind-merge'
import Image, { StaticImageData } from 'next/image'

import { TypingText } from '../common/TypingText'
import { ZoomInCard, SlideInLeft, SlideInRight } from '../common/ZoomInCard'

import ImgBg from './images/roadmap_bg.png'

import ImgRoadmap1 from './images/roadmap1.png'
import ImgRoadmap2 from './images/roadmap2.png'
import ImgRoadmap3 from './images/roadmap3.png'
import ImgRoadmap4 from './images/roadmap4.png'

function RoadmapItem({
  index,
  data,
  activeIndex,
  setActiveIndex,
}: {
  index: number
  data: {
    stageLabel: string
    title: string
    description: string
    icon: StaticImageData
    active: number
  }
  activeIndex: number
  setActiveIndex: () => void
}) {
  return (
    <div
      className="flex w-full cursor-pointer flex-col items-start justify-center font-[BakbakOne] md:flex-row"
      onMouseEnter={() => setActiveIndex()}
    >
      <SlideInLeft
        className={twMerge(
          'mb-4 w-full text-center text-[1.2rem] leading-none transition-all duration-300 md:mb-0 md:min-w-[170px] md:max-w-[180px] md:text-start md:text-[1rem] lg:min-w-[190px] lg:max-w-[210px] lg:text-[1.3rem] xl:min-w-[250px] xl:max-w-[280px] xl:text-[1.7rem]',
          data.active === activeIndex ? 'text-white' : 'text-[#434350]',
        )}
        delay={index * 200}
      >
        {data.stageLabel}
      </SlideInLeft>

      <div className="flex flex-grow items-start justify-start md:h-[200px] lg:ml-[7%] xl:ml-[8%]">
        <div className="mr-[5%] hidden h-full min-w-6 max-w-6 flex-col items-center gap-1 md:flex lg:min-w-8 lg:max-w-8 xl:mr-[5%]">
          <div
            className={twMerge(
              'h-3 w-3 rounded-full bg-white transition-all duration-300 lg:h-4 lg:w-4',
              data.active === activeIndex ? 'bg-white' : 'bg-[#434350]',
            )}
          ></div>
          <div
            className={twMerge(
              'h-full w-0.5 bg-white transition-all duration-300',
              data.active === activeIndex ? 'bg-white' : 'bg-[#434350]',
            )}
          ></div>
        </div>
        <SlideInRight
          className={twMerge(
            'flex flex-grow flex-col items-center justify-start gap-3 rounded-3xl bg-[#384156] p-4 transition-all duration-300 md:h-[168px] md:flex-row md:gap-6 lg:p-5',
            data.active === activeIndex
              ? 'text-white'
              : 'bg-[#1A2338] text-[#A1A1AA]',
          )}
          delay={index * 200}
        >
          <Image src={data.icon} className="w-full md:w-[200px]" alt="" />
          <div className={twMerge('flex h-full flex-col justify-start')}>
            <p className="mb-1 text-sm md:mb-2 md:text-base lg:text-xl xl:text-xl 2xl:text-2xl">
              {data.title}
            </p>
            <p className="text-xs md:text-sm lg:text-base xl:text-base 2xl:text-lg">
              {data.description}
            </p>
          </div>
        </SlideInRight>
      </div>
    </div>
  )
}

export default function Roadmap() {
  const [activeIndex, setActiveIndex] = useState(0)
  const items = [
    {
      stageLabel: 'Stage 1: Genesis',
      title: 'Agent Identity Is Born',
      description:
        'Every Agent starts life with a verifiable, on-chain identity. DuckChain enables seamless minting of Agent NFTs, ready for deployment in any AI flow.',
      icon: ImgRoadmap1,
      active: 0,
    },
    {
      stageLabel: ' Stage 2: Encoding',
      title: 'Strategies Become Assets',
      description:
        'Every task, strategy, and routine your agent performs is tokenized—composable, tradable, and yield-generating.',
      icon: ImgRoadmap2,
      active: 1,
    },
    {
      stageLabel: ' Stage 3: Convergence ',
      title: 'Collaborate & Compose',
      description:
        'From isolated bots to learning collectives—DuckChain enables agent-level coordination.',
      icon: ImgRoadmap3,
      active: 2,
    },
    {
      stageLabel: 'Stage 4: Autonomy',
      title: 'Autonomy Through On-Chain DAO',
      description:
        'Agents evolve with dynamic avatars and DAO-driven upgrades. Growth is encoded: agents vote, earn, and adapt directly on-chain.',
      icon: ImgRoadmap4,
      active: 3,
    },
  ]
  return (
    <div
      className="relative z-30 mb-8 flex w-full flex-col items-center justify-center overflow-hidden bg-contain bg-[right_top] bg-no-repeat px-6 text-white md:mt-0 md:px-[40px] lg:min-h-[100dvh] xl:px-[120px] 2xl:px-[200px]"
      style={{ backgroundImage: `url(${ImgBg.src})` }}
    >
      <ZoomInCard className="mb-7 mt-10 flex flex-col items-center justify-center gap-4 md:mb-12 lg:mt-0">
        <TypingText
          text="Agent Evolution Roadmap"
          speed={80}
          className={twMerge(
            'text-center font-[BakbakOne] text-[1.5rem] leading-none text-white',
            'md:text-[48px]',
            'xl:text-[48px]',
            '2xl:text-[48px]',
            '3xl:text-[48px]',
          )}
        />
        <TypingText
          text="The infrastructure path to autonomous, on-chain AI beings."
          speed={50}
          className={twMerge(
            'w-[70%] text-center font-[EXO2] text-sm font-semibold leading-none text-white/60 md:w-full',
            'md:text-lg',
            'xl:text-lg',
            '2xl:text-lg',
            '3xl:text-lg',
          )}
        />
      </ZoomInCard>

      <div
        className="flex w-full flex-col gap-3 md:gap-1"
        onMouseLeave={() => setActiveIndex(0)}
      >
        {items.map((item, index) => {
          return (
            <RoadmapItem
              key={index}
              data={item}
              index={index}
              activeIndex={activeIndex}
              setActiveIndex={() => setActiveIndex(index)}
            />
          )
        })}
      </div>
    </div>
  )
}

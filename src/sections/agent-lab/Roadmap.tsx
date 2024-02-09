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


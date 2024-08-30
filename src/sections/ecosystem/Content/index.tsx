import { useState } from 'react'

import { twMerge } from 'tailwind-merge'

import Button from '@/components/Button'

import Image from 'next/image'

interface ContentProps {
  list?: Record<string, any>[]
}

export default function Content({ list = [] }: ContentProps) {
  const [current, setCurrent] = useState(0)
  const projects = list[current]?.data || []

  return (
    <section className="m-container relative mb-20 mt-10 flex flex-col gap-3 md:h-[700px] md:flex-row">
      <Tabs
        list={list}
        current={current}
        onTab={(index) => setCurrent(index)}
      />
      <Projects projects={projects} />
    </section>
  )
}

interface TabsProps {
  list?: Record<string, any>[]
  current?: number
  onTab?: (index: number) => void
}

function Tabs({ list, current = 0, onTab }: TabsProps) {
  return (
    <nav
      className={twMerge(
        'w-full whitespace-nowrap md:w-[220px]',
        'overflow-hidden rounded-xl md:rounded-es-2xl md:rounded-ss-2xl',
        'bg-gradient-to-b from-[rgba(34,34,34,1)] to-[rgba(34,34,34,0.4)]',
        'md:scrollbar-transparent overflow-x-auto md:overflow-y-auto',
      )}
    >
      {list?.map((item, index) => (
        <div
          key={index}
          className={twMerge(
            'group',
            'relative inline-flex h-14 items-center px-6 transition-all duration-300 md:flex',
            'cursor-pointer text-white text-opacity-60 hover:text-opacity-100',
            'hover:bg-white hover:bg-opacity-5',
            index === current ? 'active text-yellow text-opacity-100' : '',
          )}
          onClick={() => onTab?.(index)}
        >
          <div className="absolute left-0 top-1/2 hidden h-6 w-[2px] -translate-y-1/2 bg-yellow md:group-[.active]:block"></div>
          <div className="relative mr-2 h-5 w-5 overflow-hidden">
            <Image
              className="-translate-y-[100px] drop-shadow-[rgba(255,255,255,0.6)_0_100px] transition-all duration-300 group-hover:drop-shadow-[rgba(255,255,255,1)_0_100px] group-[.active]:drop-shadow-[#FFDA00_0_100px]"
              fill
              src={item.partnerSymbol}
              alt=""
            />
          </div>
          <span>{item.name}</span>
        </div>
      ))}
    </nav>
  )
}

interface ProjectsProps {
  projects?: Record<string, any>[]
}

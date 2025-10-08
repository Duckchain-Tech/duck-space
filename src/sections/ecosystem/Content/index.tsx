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

function Projects({ projects }: ProjectsProps) {
  console.log(projects)

  return (
    <div
      className={twMerge(
        'flex-1',
        'overflow-hidden rounded-xl md:rounded-es-2xl md:rounded-ss-2xl',
        'bg-gradient-to-b from-[rgba(34,34,34,1)] to-[rgba(34,34,34,0.4)]',
        'md:scrollbar-transparent overflow-y-auto',
      )}
    >
      {projects?.map((project, index) => (
        <div
          className={twMerge(
            'relative flex items-center gap-4 px-3 py-5 transition-all duration-300 md:px-6',
            'after:absolute after:bottom-0 after:left-3 after:right-3 after:border-b after:border-b-[rgba(255,255,255,0.08)] after:md:left-6 after:md:right-6',
            'hover:bg-[rgba(255,255,255,0.04)]',
          )}
          key={index}
          onClick={() => {
            window.open(project.action)
          }}
        >
          <div className="relative h-12 w-12 overflow-hidden rounded-full">
            <Image className="" fill src={project.project_icon} alt="" />
          </div>
          <div className="flex-1">
            <div className="mb-1 flex gap-3">
              <div className="text-[20px] font-bold leading-[1.5] text-white">
                {project.project_name}
              </div>
              <div className="flex gap-[6px]">
                {(project.project_state as Record<string, any>[]).map(
                  (state, idx) => (
                    <div
                      className={twMerge(
                        'relative',
                        'flex items-center justify-center',
                        'h-[26px] min-w-[55px] px-2 text-[12px]',
                        'overflow-hidden rounded-lg',
                      )}
                      key={idx}
                    >
                      <span
                        className="absolute bottom-0 left-0 right-0 top-0 opacity-[0.08]"
                        style={{ backgroundColor: state.color }}
                      ></span>
                      <span
                        className="opacity-80"
                        style={{ color: state.color }}
                      >
                        {state.text}
                      </span>
                    </div>
                  ),
                )}
              </div>
            </div>
            <div className="text-[12px] leading-[1.5] text-white text-opacity-60">
              {project.project_content}
            </div>
          </div>
          <div className="hidden md:block">
            <Button className="h-8 w-[88px] rounded-xl bg-white text-[14px] font-bold text-primary">
              Explore
            </Button>
          </div>
        </div>
      ))}
    </div>
  )
}

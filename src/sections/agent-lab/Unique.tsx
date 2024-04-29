import { useState } from 'react'
import { twMerge } from 'tailwind-merge'
import Image from 'next/image'

import { TypingText } from '../common/TypingText'
import { FadeInTopLeft, FadeInTopRight, FadeInUp } from '../common/ZoomInCard'

import ImgBg from './images/unique_bg.png'

import SvgUnique1 from './images/unique1.svg'
import SvgUnique2 from './images/unique2.svg'
import SvgUnique3 from './images/unique3.svg'
import SvgUnique4 from './images/unique4.svg'
import SvgUnique5 from './images/unique5.svg'
import SvgUnique6 from './images/unique6.svg'

import ImgUniqueHale from './images/unique_hale.png'

function Uniqueitem({
  icon,
  label,
  context,
  className,
}: {
  icon?: React.ReactNode
  label?: string
  context?: string
  className?: string
}) {
  return (
    <div
      className={twMerge(
        'cursor-pointer rounded-2xl border border-[#FFFFFF]/10 bg-[#384156] px-4 py-6 font-[BakbakOne] transition-all duration-300 hover:bg-[#465270] md:px-6 md:py-10',
        className,
      )}
    >
      {icon}
      <p className="mb-1 text-xl md:text-2xl">{label}</p>
      <p className="text-sm text-[#A1A1AA] md:text-base">{context}</p>
    </div>
  )
}
export default function Unique() {
  return (
    <div
      className="relative z-30 mb-8 flex min-h-[800px] w-full flex-col items-center justify-center overflow-hidden bg-cover bg-[right_bottom] bg-no-repeat px-6 text-white md:mb-0 md:px-[40px] lg:min-h-[100dvh] xl:px-[120px] 2xl:px-[200px]"
      style={{ backgroundImage: `url(${ImgBg.src})` }}
    >
      <div className="grid h-full w-full grid-cols-1 gap-4 md:grid-cols-2 md:gap-6 lg:grid-cols-3">
        <FadeInTopLeft>
          <div className="relative mx-auto h-fit w-fit md:mx-0">
            <div className="relative z-20 font-[BakbakOne] text-[1.5rem] font-normal leading-tight md:text-[48px]">
              What Makes a<br />
              DuckChain
              <br />
              Agent <span className="text-[#FFDA00]">Unique</span>
            </div>
            <Image
              src={ImgUniqueHale}
              alt=""
              className="absolute -bottom-5 right-0 w-[200px]"
            />
          </div>
        </FadeInTopLeft>
        <FadeInUp className="mx-auto flex w-[90%] items-end justify-end text-center text-sm font-semibold leading-tight text-white/60 opacity-60 md:mx-0 md:w-full md:pr-10 md:text-start md:text-lg">
          <div>
            More than a smart contract—your on-chain persona that thinks, trades
            and evolves.
          </div>
        </FadeInUp>
        <FadeInTopRight>
          <Uniqueitem
            icon={<SvgUnique1 className="mb-2 md:mb-4" />}
            label="Agent ID"
            context="On-chain unique NFT that names your Agent."
          />
        </FadeInTopRight>
        <FadeInTopLeft>
          <Uniqueitem
            icon={<SvgUnique2 className="mb-2 md:mb-4" />}
            label="Learning Avatar"
            context="The Agent's look evolves as it learns."
          />
        </FadeInTopLeft>
        <FadeInUp>
          <Uniqueitem
            icon={<SvgUnique3 className="mb-2 md:mb-4" />}
            label="On-Chain Log"
            context="Every action recorded, verifiable, auditable."
          />
        </FadeInUp>
        <FadeInTopRight>
          <Uniqueitem
            icon={<SvgUnique4 className="mb-2 md:mb-4" />}
            label="Free to Trade"
            context="Agents move across any marketplace."
          />
        </FadeInTopRight>

        <Uniqueitem className="hidden lg:block lg:opacity-0" />
        <FadeInUp>
          <Uniqueitem
            icon={<SvgUnique5 className="mb-2 md:mb-4" />}
            label="Built-In Wallet"
            context="Holds portfolios & reward rights natively inside the NFT."
          />
        </FadeInUp>
        <FadeInTopRight>
          <Uniqueitem
            icon={<SvgUnique6 className="mb-2 md:mb-4" />}
            label="Self-Governed"
            context="Owners vote to upgrade strategies & revenue splits."
          />
        </FadeInTopRight>
      </div>
    </div>
  )
}

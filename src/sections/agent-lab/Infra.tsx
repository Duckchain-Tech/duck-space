import Image, { StaticImageData } from 'next/image'
import { twMerge } from 'tailwind-merge'

import { FadeInRight, FadeInLeft } from '../common/ZoomInCard'
import { TypingText } from '../common/TypingText'

import ImgInfra1 from './images/infra1.png'
import ImgInfra2 from './images/infra2.png'
import ImgInfra3 from './images/infra3.png'
import ImgInfra4 from './images/infra4.png'

import ImgTrajectory from './images/trajectory.png'
import ImgSpaceship from './images/spaceship.png'
import FrameSequencePlayer from '../duck/HaloAnimation'

function InfraItem({
  icon,
  label,
  context,
  className,
}: {
  icon: StaticImageData
  label: string
  context: string
  className?: string
}) {
  return (
    <div
      className={twMerge(
        'w-full cursor-pointer rounded-3xl bg-[#384156] p-4 transition-all duration-300 hover:bg-[#465270] md:w-[330px] md:p-6',
        className,
      )}
    >
      <Image src={icon} alt="" className="mb-4" />
      <p className="text-xl font-bold md:text-2xl">{label}</p>
      <p className="text-xs font-semibold text-[#A1A1AA] md:text-sm">
        {context}
      </p>
    </div>
  )
}
export default function Infra() {
  return (
    <div className="relative z-30 mx-auto mb-6 flex min-h-[800px] w-full flex-col-reverse items-center justify-between overflow-hidden px-6 text-white md:px-[40px] lg:min-h-[100dvh] xl:flex-row xl:px-[120px] 2xl:px-[200px]">
      <div className="flex flex-col items-center justify-start gap-4 md:flex-row">
        <FadeInLeft className="flex flex-col items-center justify-center gap-4 md:mb-10">
          <InfraItem
            icon={ImgInfra1}
            label="ZK-Protected AI Runs"
            context="Run agents securely with TEE + ZK—ensuring every action is trustless, auditable, and censorship-resistant."
          />
          <InfraItem
            icon={ImgInfra3}
            label="One-Stop Dev Hub"
            context="Launch, customize, and scale agents via a modular dev suite integrated with Telegram UI, bots, and mini-apps."
          />
        </FadeInLeft>
        <FadeInRight className="flex flex-col items-center justify-center gap-4 md:mt-10">
          <InfraItem
            icon={ImgInfra2}
            label="Tokenized Agents"
            context="Agents are NFTs that hold memory, value, and logic—tradable, upgradable, and composable."
          />
          <InfraItem
            icon={ImgInfra4}
            label="Data Union Marketplace"
            context="Users contribute data and earn; agents gain richer inputs and evolve. A flywheel connecting human and AI."
          />
        </FadeInRight>
      </div>
      <div className="relative flex flex-col items-center justify-center xl:gap-[164px]">
        <FadeInRight className="relative z-20 mb-10 flex flex-col items-center justify-center gap-4 lg:mb-16">
          <TypingText
            text="AI Native Infra"
            speed={80}
            className={twMerge(
              'text-center font-[BakbakOne] text-[1.5rem] font-normal leading-none text-white',
              'md:text-[48px]',
            )}
          />
          <TypingText
            text="All AI + Data Infra in One Chain"
            speed={50}
            className={twMerge(
              'font-[EXO2] text-sm font-semibold leading-none text-white/60',
              'md:text-lg',
            )}
          />
        </FadeInRight>

        <FadeInRight className="relative mb-20 xl:mb-0">
          <Image
            src={ImgSpaceship}
            alt=""
            className="animate-duck relative z-20 mx-auto w-[80%] md:w-[364px] 2xl:w-[440px]"
          />
          <FrameSequencePlayer
            href="https://static.duckchain.io/hale/"
            label="hale_"
            type="png"
            length={35}
            fps={16}
            className={twMerge(
              'absolute -right-[20px] -top-[30px] z-30 w-full scale-[1.2]',
            )}
          />
          <Image
            src={ImgTrajectory}
            alt=""
            className="absolute -bottom-[140px] -right-[60px] min-w-[500px] md:-bottom-[200px] md:-right-[140px] md:min-w-[800px]"
          />
        </FadeInRight>
      </div>
    </div>
  )
}

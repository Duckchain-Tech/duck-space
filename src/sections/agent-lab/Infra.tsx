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

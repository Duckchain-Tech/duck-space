import Image from 'next/image'
import { twMerge } from 'tailwind-merge'

import { FadeInCard } from '../common/FadeInCard'
import { ZoomInCard } from '../common/ZoomInCard'

import SvgAmbassador from './images/ambassador.svg'
import ImgSpaceship from './images/spaceship.png'

export default function AmbassadorProgram() {
  return (
    <div
      className="relative mb-16 mt-32 flex scroll-mt-[150px] flex-col-reverse items-center justify-center xl:mb-[130px] xl:mt-[130px] xl:scroll-mt-[240px] xl:flex-row"
      id="ambassador"
    >
      <div className="flex w-[90%] items-center justify-start rounded-[1.5rem] bg-[#384156] p-6 text-white md:p-8 xl:w-[80%] xl:p-12 3xl:p-[120px]">
        <ZoomInCard className="w-full xl:w-[598px]">
          <div className="mb-2 w-full text-[1.5rem] font-bold leading-tight md:mb-4 md:text-[42px] lg:text-[56px] xl:w-[50%] 3xl:text-[76px]">
            Ambassador Program
          </div>
          <div className="mb-2 w-full text-sm font-medium leading-normal text-white/60 md:mb-4 md:font-semibold lg:w-[70%] xl:w-[80%] xl:text-xl 3xl:w-full 3xl:text-2xl">
            Join a passionate community of advocates helping to drive the
            adoption of decentralized AI.
          </div>
          <div className="mb-2 text-sm font-medium leading-normal md:mb-8 md:font-semibold xl:text-xl 3xl:text-2xl">
            As an ambassador, you&apos;ll play a vital role in driving:
            <p className="ml-2">• Awareness</p>
            <p className="ml-2">• Education</p>
            <p className="ml-2">• Adoption of our technology</p>
          </div>
          <div
            className="flex w-fit !cursor-pointer items-center justify-center gap-1 rounded-[1rem] bg-[#FFDA00] px-3 py-2 text-xs text-black shadow-[3px_3px_0px_0px_#0000004D] transition-all duration-300 hover:bg-[#FFB800] md:px-6 md:py-4 md:text-base"
            onClick={() =>
              window.open(
                'https://docs.google.com/forms/d/e/1FAIpQLSdnsNbGMm6tTnAwtNeXK1rljE5sWNrvltb2MQp2btEYyOSsFw/viewform',
                '_blank',
              )
            }
          >
            <SvgAmbassador />
            <p>
              <span className="mr-1 font-bold">Apply</span>
              <span>to be an Ambassador</span>
            </p>
          </div>
        </ZoomInCard>
      </div>
      <FadeInCard
        className={twMerge(
          'animate-duck relative z-20 -mt-20 mb-20 w-[200px] xl:absolute xl:mb-0',
          'xl:-top-[0px] xl:right-[12%] xl:w-[420px]',
          '2xl:-top-[0] 2xl:right-[12%] 2xl:w-[470px]',
          '3xl:-top-[0px] 3xl:right-[12%] 3xl:w-[614px]',
        )}
        delay={700}
      >
        <Image src={ImgSpaceship} alt="" className="h-full w-full" />
      </FadeInCard>
    </div>
  )
}

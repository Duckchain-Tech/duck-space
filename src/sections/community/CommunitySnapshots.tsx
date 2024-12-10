import Image, { StaticImageData } from 'next/image'
import { twMerge } from 'tailwind-merge'
import { useState } from 'react'

import { FadeInCard } from '../common/FadeInCard'
import { TypingText } from '../common/TypingText'

import PhotoWall from './PhotoWall'
import PhotoWallDown from './PhotoWallDown'

import ImgCommunityIcon from './images/community_icon.png'
import ImgPhoto1 from './images/photo_icon1.png'
import ImgPhoto2 from './images/photo_icon2.png'
import ImgPhoto3 from './images/photo_icon3.png'
import ImgPhoto4 from './images/photo_icon4.png'

const communityList: Record<
  number,
  { images1: string[]; images2: string[] }[]
> = {
  2024: [
    {
      images1: [
        'https://static.duckchain.io/community/2024-bnb-week1.png',
        'https://static.duckchain.io/community/2024-bnb-week2.png',
        'https://static.duckchain.io/community/2024-bnb-week3.png',
        'https://static.duckchain.io/community/2024-bnb-week4.png',
        // 'https://static.duckchain.io/community/2024-bnb-week5.png',
        // 'https://static.duckchain.io/community/2024-bnb-week6.png',
        'https://static.duckchain.io/community/2024-bnb-week7.png',
        'https://static.duckchain.io/community/2024-bnb-week8.png',
        'https://static.duckchain.io/community/2024-bnb-week9.png',
        'https://static.duckchain.io/community/2024-bnb-week10.png',
      ],
      images2: [
        'https://static.duckchain.io/community/2024-bnb-week11.png',
        'https://static.duckchain.io/community/2024-bnb-week12.png',
        'https://static.duckchain.io/community/2024-bnb-week13.png',
        'https://static.duckchain.io/community/2024-bnb-week14.png',
        'https://static.duckchain.io/community/2024-bnb-week15.png',
        'https://static.duckchain.io/community/2024-bnb-week16.png',
        'https://static.duckchain.io/community/2024-bnb-week17.png',
        'https://static.duckchain.io/community/2024-bnb-week18.png',
        'https://static.duckchain.io/community/2024-bnb-week19.png',
        'https://static.duckchain.io/community/2024-bnb-week20.png',
        'https://static.duckchain.io/community/2024-bnb-week21.png',
      ],
    },
    {
      images1: [
        'https://static.duckchain.io/community/2024-devcon-sea1.png',
        'https://static.duckchain.io/community/2024-devcon-sea2.png',
        'https://static.duckchain.io/community/2024-devcon-sea3.png',
        'https://static.duckchain.io/community/2024-devcon-sea4.png',
        'https://static.duckchain.io/community/2024-devcon-sea5.png',
        'https://static.duckchain.io/community/2024-devcon-sea6.png',
        'https://static.duckchain.io/community/2024-devcon-sea7.png',
        'https://static.duckchain.io/community/2024-devcon-sea8.png',
        'https://static.duckchain.io/community/2024-devcon-sea9.png',
      ],
      images2: [
        'https://static.duckchain.io/community/2024-devcon-sea10.png',
        'https://static.duckchain.io/community/2024-devcon-sea11.png',
        'https://static.duckchain.io/community/2024-devcon-sea12.png',
        // 'https://static.duckchain.io/community/2024-devcon-sea13.png',
        'https://static.duckchain.io/community/2024-devcon-sea14.png',
        'https://static.duckchain.io/community/2024-devcon-sea15.png',
        'https://static.duckchain.io/community/2024-devcon-sea16.png',
        'https://static.duckchain.io/community/2024-devcon-sea17.png',
        'https://static.duckchain.io/community/2024-devcon-sea18.png',
      ],
    },
  ],
  2025: [
    {
      images1: [
        'https://static.duckchain.io/community/2025-consensus-hong-kong1.png',
        'https://static.duckchain.io/community/2025-consensus-hong-kong2.png',
        'https://static.duckchain.io/community/2025-consensus-hong-kong3.png',
        'https://static.duckchain.io/community/2025-consensus-hong-kong4.png',
        'https://static.duckchain.io/community/2025-consensus-hong-kong5.png',
        'https://static.duckchain.io/community/2025-consensus-hong-kong6.png',
        'https://static.duckchain.io/community/2025-consensus-hong-kong7.png',
        'https://static.duckchain.io/community/2025-consensus-hong-kong8.png',
        'https://static.duckchain.io/community/2025-consensus-hong-kong9.png',
      ],
      images2: [
        'https://static.duckchain.io/community/2025-consensus-hong-kong10.png',
        'https://static.duckchain.io/community/2025-consensus-hong-kong11.png',
        'https://static.duckchain.io/community/2025-consensus-hong-kong12.png',
        'https://static.duckchain.io/community/2025-consensus-hong-kong13.png',
        'https://static.duckchain.io/community/2025-consensus-hong-kong14.png',
        'https://static.duckchain.io/community/2025-consensus-hong-kong15.png',
        'https://static.duckchain.io/community/2025-consensus-hong-kong16.png',
        'https://static.duckchain.io/community/2025-consensus-hong-kong17.png',
        'https://static.duckchain.io/community/2025-consensus-hong-kong18.png',
      ],
    },
    {
      images1: [
        'https://static.duckchain.io/community/2025-token-dubai1.png',
        'https://static.duckchain.io/community/2025-token-dubai2.png',
        'https://static.duckchain.io/community/2025-token-dubai3.png',
        'https://static.duckchain.io/community/2025-token-dubai4.png',
        'https://static.duckchain.io/community/2025-token-dubai5.png',
        'https://static.duckchain.io/community/2025-token-dubai6.png',
        'https://static.duckchain.io/community/2025-token-dubai7.png',
        'https://static.duckchain.io/community/2025-token-dubai8.png',
        // 'https://static.duckchain.io/community/2025-token-dubai9.png',
      ],
      images2: [
        'https://static.duckchain.io/community/2025-token-dubai10.png',
        'https://static.duckchain.io/community/2025-token-dubai11.png',
        'https://static.duckchain.io/community/2025-token-dubai12.png',
        'https://static.duckchain.io/community/2025-token-dubai13.png',
        'https://static.duckchain.io/community/2025-token-dubai14.png',
        'https://static.duckchain.io/community/2025-token-dubai15.png',
        'https://static.duckchain.io/community/2025-token-dubai16.png',
        'https://static.duckchain.io/community/2025-token-dubai17.png',
        'https://static.duckchain.io/community/2025-token-dubai18.png',
      ],
    },
    {
      images1: [
        'https://static.duckchain.io/community/2025-BUIDL-Asia1.png',
        'https://static.duckchain.io/community/2025-BUIDL-Asia2.png',
        'https://static.duckchain.io/community/2025-BUIDL-Asia3.png',
        'https://static.duckchain.io/community/2025-BUIDL-Asia4.png',
        'https://static.duckchain.io/community/2025-BUIDL-Asia5.png',
      ],
      images2: [
        'https://static.duckchain.io/community/2025-BUIDL-Asia5.png',
        'https://static.duckchain.io/community/2025-BUIDL-Asia4.png',
        'https://static.duckchain.io/community/2025-BUIDL-Asia3.png',
        'https://static.duckchain.io/community/2025-BUIDL-Asia2.png',
        'https://static.duckchain.io/community/2025-BUIDL-Asia1.png',
      ],
    },
  ],
}

export default function CommunitySnapshots() {
  const [selectYear, setSelectYear] = useState(2025)
  const [selectType, setSelecttype] = useState(0)
  return (
    <div
      className="-mt-16 mb-0 flex scroll-mt-[50px] flex-col items-center justify-center pt-8 text-white md:-mt-0 md:mb-[400px] xl:scroll-mt-[100px]"
      id="events"
    >
      <FadeInCard
        delay={300}
        className="z-20 flex h-full w-full flex-col items-center justify-center pb-32 md:pb-0"
      >
        <TypingText
          text="Community Snapshots"
          speed={80}
          className="mb-6 text-center text-[1.725rem] font-bold leading-none text-white md:mb-10 md:text-[70px] xl:text-[80px] 2xl:text-[80px] 3xl:text-[100px]"
        />
        <div className="relative z-20 mb-6 flex h-9 w-fit items-center justify-center overflow-hidden rounded-full border">
          <div
            className={twMerge(
              'flex h-full cursor-pointer items-center justify-center px-8 text-sm font-bold leading-none transition-all duration-300 hover:opacity-70',
              selectYear === 2024 && 'bg-white text-black',
            )}
            onClick={() => {
              setSelecttype(0)
              setSelectYear(2024)
            }}
          >
            2024
          </div>
          <div
            className={twMerge(
              'flex h-full cursor-pointer items-center justify-center px-8 text-sm font-bold leading-none transition-all duration-300 hover:opacity-70',
              selectYear === 2025 && 'bg-white text-black',
            )}
            onClick={() => {
              setSelecttype(0)
              setSelectYear(2025)
            }}
          >
            2025
          </div>
        </div>
        <div className="relative z-30 mb-16 flex items-center justify-center gap-4 xl:mb-6">
          {selectYear === 2024 && (
            <div
              className={twMerge(
                'flex h-10 w-[8rem] cursor-pointer items-center justify-center gap-1 rounded-xl text-black shadow-[3px_3px_0px_0px_#0000004D] transition-all duration-300 md:h-11 md:w-[11rem] xl:h-[3.25rem] xl:w-[16rem]',
                selectType === 0
                  ? 'bg-[#FFDA00]'
                  : 'bg-white hover:bg-[#E5E5E5]',
              )}
              onClick={() => setSelecttype(0)}
            >
              <div className="text-center text-[10px] font-bold text-black md:text-xs xl:text-base">
                Binance Blockchain
                <br />
                Week Dubai
              </div>
            </div>
          )}
          {selectYear === 2024 && (
            <div
              className={twMerge(
                'flex h-[2.5rem] w-[6rem] cursor-pointer items-center justify-center gap-1 rounded-xl text-black shadow-[3px_3px_0px_0px_#0000004D] transition-all duration-300 md:h-11 md:w-[11rem] xl:h-[3.25rem] xl:w-[16rem]',
                selectType === 1
                  ? 'bg-[#FFDA00]'
                  : 'bg-white hover:bg-[#E5E5E5]',
              )}
              onClick={() => setSelecttype(1)}
            >
              <div className="text-center text-[10px] font-bold text-black md:text-xs xl:text-base">
                Devcon SEA
              </div>
            </div>
          )}

          {selectYear === 2025 && (
            <div
              className={twMerge(
                'flex h-[2.5rem] w-[6rem] cursor-pointer items-center justify-center gap-1 rounded-xl text-black shadow-[3px_3px_0px_0px_#0000004D] transition-all duration-300 md:h-11 md:w-[11rem] xl:h-[3.25rem] xl:w-[16rem]',
                selectType === 0
                  ? 'bg-[#FFDA00]'
                  : 'bg-white hover:bg-[#E5E5E5]',
              )}
              onClick={() => setSelecttype(0)}
            >
              <div className="text-center text-[10px] font-bold text-black md:text-xs xl:text-base">
                Consensus Hong Kong
              </div>
            </div>
          )}
          {selectYear === 2025 && (
            <div
              className={twMerge(
                'flex h-[2.5rem] w-[6rem] cursor-pointer items-center justify-center gap-1 rounded-xl text-black shadow-[3px_3px_0px_0px_#0000004D] transition-all duration-300 md:h-11 md:w-[11rem] xl:h-[3.25rem] xl:w-[16rem]',
                selectType === 1
                  ? 'bg-[#FFDA00]'
                  : 'bg-white hover:bg-[#E5E5E5]',
              )}
              onClick={() => setSelecttype(1)}
            >
              <div className="text-center text-[10px] font-bold text-black md:text-xs xl:text-base">
                Token 2049 Dubai
              </div>
            </div>
          )}
          {selectYear === 2025 && (
            <div
              className={twMerge(
                'flex h-[2.5rem] w-[6rem] cursor-pointer items-center justify-center gap-1 rounded-xl text-black shadow-[3px_3px_0px_0px_#0000004D] transition-all duration-300 md:h-11 md:w-[11rem] xl:h-[3.25rem] xl:w-[16rem]',
                selectType === 2
                  ? 'bg-[#FFDA00]'
                  : 'bg-white hover:bg-[#E5E5E5]',
              )}
              onClick={() => setSelecttype(2)}
            >
              <div className="text-center text-[10px] font-bold text-black md:text-xs xl:text-base">
                BUIDL Asia
              </div>
            </div>
          )}
        </div>
        <div className="relative max-w-full">
          <PhotoWall
            images1={communityList[selectYear][selectType].images1}
            images2={communityList[selectYear][selectType].images2}
          />
          <PhotoWallDown
            images1={communityList[selectYear][selectType].images1}
            images2={communityList[selectYear][selectType].images2}
          />
          <Image
            src={ImgCommunityIcon}
            alt=""
            priority
            className="absolute -bottom-[70px] left-0 object-cover object-left-bottom md:-bottom-[220px]"
          />
          <Image
            src={ImgPhoto1}
            alt=""
            className={twMerge(
              'absolute -top-[30px] left-[30px] z-20 w-[36px]',
              'md:-top-[48px] md:left-[120px] md:w-[56px]',
              'lg:-top-[64px] lg:left-[140px] lg:w-[76px]',
              '2xl:-top-[80px] 2xl:left-[230px] 2xl:w-[88px]',
            )}
          />
          <Image
            src={ImgPhoto2}
            alt=""
            className={twMerge(
              'absolute -bottom-[60px] left-[16px] z-20 w-[140px]',
              'md:-bottom-[120px] md:left-[20px] md:w-[280px]',
              'lg:-bottom-[160px] lg:left-[44px] lg:w-[360px]',
              '2xl:-bottom-[180px] 2xl:left-[50px] 2xl:w-[420px]',
            )}
          />
          <Image
            src={ImgPhoto3}
            alt=""
            className={twMerge(
              'absolute -top-[72px] right-[20px] w-[120px]',
              'md:-top-[98px] md:right-[60px] md:w-[160px]',
              'lg:-top-[146px] lg:right-[80px] lg:w-[240px]',
              '2xl:-top-[180px] 2xl:right-[112px] 2xl:w-[298px]',
            )}
          />
          <Image
            src={ImgPhoto4}
            alt=""
            className={twMerge(
              'absolute -bottom-[40px] right-[40px] z-20 w-[80px]',
              'md:-bottom-[50px] md:right-[120px] md:w-[120px]',
              'lg:-bottom-[80px] lg:right-[180px] lg:w-[180px]',
              '2xl:-bottom-[100px] 2xl:right-[266px] 2xl:w-[220px]',
            )}
          />
        </div>
      </FadeInCard>
    </div>
  )
}

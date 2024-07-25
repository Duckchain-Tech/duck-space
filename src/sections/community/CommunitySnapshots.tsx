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


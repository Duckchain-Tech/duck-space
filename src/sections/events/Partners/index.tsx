import SvgStar1 from './images/star-1.svg'
import SvgStar2 from './images/star-2.svg'
import SvgStar3 from './images/star-3.svg'
import SvgStar4 from './images/star-4.svg'

import Image from 'next/image'
import ImgLogo1 from './images/logo-1.png'
import ImgLogo2 from './images/logo-2.png'
import ImgLogo3 from './images/logo-3.png'
import ImgLogo4 from './images/logo-4.png'
import ImgLogo5 from './images/logo-5.png'
import ImgLogo6 from './images/logo-6.png'
import ImgLogo7 from './images/logo-7.png'
import ImgLogo8 from './images/logo-8.png'
import ImgLogo9 from './images/logo-9.png'
import ImgLogo10 from './images/logo-10.png'
import ImgLogo11 from './images/logo-11.png'
import ImgLogo12 from './images/logo-12.png'
import ImgLogo13 from './images/logo-13.png'
import ImgLogo14 from './images/logo-14.png'
import ImgLogo15 from './images/logo-15.png'
import ImgLogo16 from './images/logo-16.png'
import ImgLogo17 from './images/logo-17.png'
import ImgLogo18 from './images/logo-18.png'

const PARTNERS = [
  ImgLogo1,
  ImgLogo2,
  ImgLogo3,
  ImgLogo4,
  ImgLogo5,
  ImgLogo6,
  ImgLogo7,
  ImgLogo8,
  ImgLogo9,
  ImgLogo10,
  ImgLogo11,
  ImgLogo12,
  ImgLogo13,
  ImgLogo14,
  ImgLogo15,
  ImgLogo16,
  ImgLogo17,
  ImgLogo18,
]

export default function Partners() {
  return (
    <section className="mb-14 mt-12">
      <div className="m-container flex justify-between">
        <SvgStar3 className="ml-[7%]" />
        <h1 className="mb-10 flex items-center gap-2">
          <SvgStar1 />
          <span className="text-[32px] font-bold uppercase [text-shadow:0_0.1em_#FFDA00]">
            Partners
          </span>
          <SvgStar2 />
        </h1>
        <SvgStar4 className="ml-[11%] mr-[4%] mt-2" />
      </div>
      <div className="m-container flex flex-wrap justify-between rounded-[40px] bg-white bg-opacity-60 py-5">
        {PARTNERS.map((image, index) => (
          <Image
            key={index}
            className="my-3 w-[140px] md:my-5 md:w-[180px]"
            src={image}
            alt=""
          />
        ))}
      </div>
    </section>
  )
}

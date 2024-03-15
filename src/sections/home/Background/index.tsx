import SvgBg from './images/bg.svg'
import SvgSnow from './images/snow.svg'

export default function Background() {
  return (
    <div className="relative">
      <SvgBg className="w-full" />
      <SvgSnow className="absolute bottom-[-5.738%] left-[5.069%] z-10 w-[81.736%]" />
    </div>
  )
}

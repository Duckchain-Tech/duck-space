import SvgBg from './images/bg.svg'

export default function Background() {
  return (
    <section className="absolute left-0 top-[60px] h-full w-full overflow-hidden md:top-0">
      <SvgBg className="w-full" />
    </section>
  )
}

import Button from '@/components/Button'
import { toast } from '@/components/Modal/toast'

export default function Masthead() {
  return (
    <section className="m-container relative pb-16 pt-32 text-center md:text-left">
      <h1 className="mb-4 text-[48px] font-extrabold leading-none text-yellow md:mb-3">
        DuckChain EcoSystem
      </h1>
      <p className="mb-10 text-[20px] font-extrabold leading-none text-white md:mb-8 md:text-[24px]">
        Explore the fun on Duck World
      </p>
      <Button
        className="h-[44px] w-[80%] rounded-[16px] bg-yellow text-[16px] font-bold text-primary md:w-[166px]"
        onClick={() =>
          window.open('https://forms.gle/kSnaVn215XUEyNq4A', '_blank')
        }
      >
        Submit your Dapp
      </Button>
    </section>
  )
}

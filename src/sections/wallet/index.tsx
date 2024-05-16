'use client'
import { useEffect, useState } from 'react'
import { twMerge } from 'tailwind-merge'
import Image from 'next/image'
import { usePathname } from 'next/navigation'

import { useTonAddress } from '@tonconnect/ui-react'
import { useAppKitAccount } from '@reown/appkit/react'

import Button from '@/components/Button'

import TonWalletButton from '@/components/TonWallet/WalletButton'
import WalletButton from '@/components/evmBotton/index'

import { useStake } from '@/sections/stake/hooks'
import useContract from '@/hooks/useContract'
import { useTon } from '@/hooks/ton/useTon'

import SvgDown from './images/down.svg'
import SvgConnected from './images/connected.svg'
import ImgTon from '@/sections/images/ton.png'
import ImgDuckChain from '@/sections/images/duck_chain.png'

function AddressMenu({
  show,
  onClose,
}: {
  show: boolean
  onClose: () => void
}) {
  const pathname = usePathname()
  return (
    <div
      className={twMerge(
        'absolute right-4 top-[60px] w-[338px] rounded-xl border border-white/10 bg-[#1E1E1E] px-6 py-4 md:top-[80px]',
        show ? 'block' : 'hidden',
      )}
      onMouseLeave={onClose}
    >
      <WalletButton />
      {pathname == '/stake' && <TonWalletButton />}
    </div>
  )
}

export default function Wllet({ className }: { className?: string }) {
  const [show, setShow] = useState<boolean>(false)

  const { address } = useAppKitAccount()
  const tonAddress = useTonAddress()

  const pathname = usePathname()

  const {
    setBalanceof,
    setDuckBalanceOf,
    setStakeTotal,
    setStakeList,
    setAllowanceNum,
    setSelectList,
  } = useStake()
  const { getBalance, getAllowance } = useContract()
  const { getJettonBalance } = useTon()

  useEffect(() => {
    if (address && pathname == '/stake') {
      getBalance(address)
      getAllowance()
    } else {
      setBalanceof(0)
      setStakeTotal(0)
      setStakeList([])
      setSelectList([])
      setAllowanceNum(0)
    }
  }, [address, pathname])

  useEffect(() => {
    if (tonAddress && pathname == '/stake') {
      getJettonBalance(tonAddress)
    } else {
      setDuckBalanceOf(0)
    }
  }, [tonAddress, pathname])

  return (
    <div className={twMerge('flex-shrink-0 select-none')}>
      <Button
        className={twMerge(
          'h-[2.875rem] rounded-xl bg-yellow px-[18px] text-[14px] font-bold text-black',
          className,
        )}
        onClick={() => setShow(!show)}
      >
        <div className="flex items-center justify-between gap-1.5">
          <div className="relative">
            {address && (
              <SvgConnected className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5" />
            )}
            <Image src={ImgDuckChain} alt="" className="w-5" />
          </div>
          {pathname == '/stake' && (
            <div className="relative">
              <Image src={ImgTon} alt="" className="w-5" />
              {tonAddress && (
                <SvgConnected className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5" />
              )}
            </div>
          )}

          <div className="flex items-center justify-end gap-1">
            <span>Wallet</span>
            <SvgDown className={twMerge('h-4 w-4', show && 'rotate-180')} />
          </div>
        </div>
      </Button>
      <AddressMenu show={show} onClose={() => setShow(false)} />
    </div>
  )
}

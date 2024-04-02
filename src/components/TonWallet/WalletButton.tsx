'use client'
import { useTonConnectUI, useTonAddress } from '@tonconnect/ui-react'

import Image from 'next/image'
import { twMerge } from 'tailwind-merge'
import { formatAddress } from '@/utils/formatter'

import Button from '@/components/Button'
import { Icon } from '@/sections/common/Icon'
import Clipboard from '@/components/Clipboard'

import SvgCopy from './images/copy.svg'
import SvgLoginOut from './images/login_out.svg'
import ImgTon from '@/sections/images/ton.png'

export default function WalletButton() {
  const [tonConnectUI] = useTonConnectUI()
  const address = useTonAddress()

  return (
    <div className={'relative flex-shrink-0'}>
      {address ? (
        <div className="flex items-center justify-between py-2">
          <div className="flex items-center justify-start gap-2">
            <Image src={ImgTon} alt="" className="w-8" />
            <span className="font-bold ">{formatAddress(address)}</span>
          </div>
          <div className="flex items-center justify-end gap-2">
            <Clipboard text={address}>
              <SvgCopy className="cursor-pointer select-none" />
            </Clipboard>

            <SvgLoginOut
              className="cursor-pointer select-none"
              onClick={() => tonConnectUI.disconnect()}
            />
          </div>
        </div>
      ) : (
        <Button
          className={twMerge('h-10 w-full rounded-xl bg-white text-black')}
          onClick={() => tonConnectUI.openModal()}
        >
          <Icon
            icon={ImgTon}
            label="Connect TON Wallet"
            iconClass="w-5"
            className="text-xs font-bold"
          />
        </Button>
      )}
    </div>
  )
}

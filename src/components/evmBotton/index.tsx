'use client'
import { useEffect } from 'react'
import Image from 'next/image'
import { twMerge } from 'tailwind-merge'
import { formatAddress } from '@/utils/formatter'

import { useAppKit, useAppKitAccount, useDisconnect } from '@reown/appkit/react'

import Button from '@/components/Button'
import Clipboard from '@/components/Clipboard'
import { Icon } from '@/sections/common/Icon'



import SvgCopy from './images/copy.svg'
import SvgLoginOut from './images/login_out.svg'
import ImgDuckChain from '@/sections/images/duck_chain.png'

export default function EvmButton() {
  const { open } = useAppKit()
  const { disconnect } = useDisconnect()
  const { address } = useAppKitAccount()

  return (
    <div className={twMerge('relative mb-2 flex-shrink-0')}>
      {address ? (
        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center justify-start gap-2">
            <Image src={ImgDuckChain} alt="" className="w-8" />
            <span className="font-bold ">{formatAddress(address)}</span>
          </div>
          <div className="flex items-center justify-end gap-2">
            <Clipboard text={address}>
              <SvgCopy className="cursor-pointer select-none" />
            </Clipboard>

            <SvgLoginOut
              className="cursor-pointer select-none"
              onClick={() => disconnect()}
            />
          </div>
        </div>
      ) : (
        <Button
          className={twMerge('h-10 w-full rounded-xl bg-white text-black')}
          onClick={address ? () => disconnect() : () => open()}
        >
          <Icon
            icon={ImgDuckChain}
            label="Connect EVM Wallet"
            iconClass="w-5"
            className="text-xs font-bold"
          />
        </Button>
      )}
    </div>
  )
}

import './index.css'
import { useEffect } from 'react'
import Image from 'next/image'
import { twMerge } from 'tailwind-merge'

import Button from '@/components/Button'

import { formatNumber } from '@/utils/formatNum'

import { useAppKit, useAppKitAccount, useDisconnect } from '@reown/appkit/react'

import { useCliffClaimContract } from '@/hooks/useContract'

import { formatAddress1 } from '@/utils/formatter'

import dayjs from 'dayjs'

import ImgHalo from './images/halo.png'
import ImgClaim from './images/claim_bg.png'
import ImgDuck from './images/duck.png'
import ImgWallet from './images/wallet.png'
import ImgSpaceship from './images/spaceship.png'
import ImgDisConnect from './images/disconnect.png'

function DuckIcon({
  value,
  className,
  valueClassName,
}: {
  value: number
  className?: string
  valueClassName?: string
}) {
  return (
    <div
      className={twMerge(
        'flex items-center justify-end text-sm leading-[1.4] md:text-2xl',
        className,
      )}
    >
      <span className={twMerge('mr-2 md:mr-3', valueClassName)}>
        {formatNumber(value)}
      </span>
      <Image src={ImgDuck} className="w-4 select-none md:w-6" alt="" />

      <span className="ml-1 text-white">$DUCK</span>
    </div>
  )
}
export default function ClaimDetail() {
  const { open } = useAppKit()
  const { disconnect } = useDisconnect()
  const { address } = useAppKitAccount()
  const { getParameters, reward, claim } = useCliffClaimContract()

  const hanlenClaim = async () => {
    await claim()
  }

  // console.log(reward)

  useEffect(() => {
    if (address) {
      getParameters(address)
    }
  }, [address])
  return (
    <section className="relative overflow-hidden">
      <Image
        src={ImgClaim}
        alt=""
        className="min-h-screen w-full object-cover object-[calc(0%)] md:object-center"
      />
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="relative mb-6 md:mb-10">
          <h1 className="relative z-20 text-center text-3xl font-bold leading-none text-white md:text-[48px]">
            Claim your <span className="text-[#FFDA00]">$DUCK</span>
          </h1>
          <Image
            src={ImgHalo}
            alt=""
            className="absolute right-[40px] top-0 w-[120px] select-none md:right-[80px] md:w-[220px]"
          />
        </div>
        <div className="relative z-20 w-[94vw] rounded-3xl bg-[#384156] p-5 font-bold md:w-[630px] md:p-10">
          <div className="flex items-center justify-between gap-1">
            <span className="text-base leading-normal text-[#A1A1AA] md:text-xl">
              Total
            </span>
            <DuckIcon
              value={address ? (reward?.totalReward ?? 0) : 0}
              valueClassName="text-[#FFDA00]"
            />
          </div>
          <div className="my-3 h-px w-full bg-[#FFFFFF]/10 md:my-6" />
          <div className="mb-5 flex flex-col gap-3 md:mb-10 md:gap-6">
            <div className="flex items-center justify-between gap-1">
              <span className="text-base leading-normal text-[#A1A1AA] md:text-xl">
                Claimed
              </span>
              <DuckIcon
                value={address ? (reward?.claimedReward ?? 0) : 0}
                valueClassName="text-white"
              />
            </div>
            <div className="flex items-center justify-between gap-1">
              <span className="text-base leading-normal text-[#A1A1AA] md:text-xl">
                Claimable
              </span>
              <DuckIcon
                value={address ? (reward?.claimableReward ?? 0) : 0}
                valueClassName="text-white"
              />
            </div>
          </div>
          {!address ? (
            <Button
              className="mb-2 h-8 w-full gap-2 text-sm leading-tight shadow-[3px_3px_0px_0px_#0000004D] md:mb-3 md:h-12 md:text-xl"
              onClick={() => open?.()}
            >
              <Image src={ImgWallet} alt="" className="w-4 md:w-6" />
              <span>Connect Wallet</span>
            </Button>
          ) : (
            <div className="mb-1 flex justify-center gap-3 md:gap-4">
              <Button
                className={twMerge(
                  'h-8 w-full gap-2 bg-[#FFDA00] text-sm leading-tight text-[#0D0C00] shadow-[3px_3px_0px_0px_#0000004D] md:h-12 md:text-xl',
                  (!reward?.claimableReward || !reward?.isStart) &&
                    'text-white',
                )}
                onClick={() => hanlenClaim()}
                disabled={!reward?.claimableReward || !reward?.isStart}
              >
                {!reward ||
                reward?.totalReward == 0 ||
                (reward.claimableReward == 0 &&
                  reward?.totalReward &&
                  reward?.totalReward > reward?.claimedReward)
                  ? 'No Claimable Tokens'
                  : reward?.claimableReward
                    ? 'claim'
                    : 'Fully Claimed'}
              </Button>
              <Button
                className="h-8 w-10 bg-[#0D0C00]/90 px-2 text-sm shadow-[3px_3px_0px_0px_#0000004D] md:h-12 md:w-14 md:px-3 md:text-lg"
                onClick={() => disconnect()}
              >
                <Image src={ImgDisConnect} alt="" className="w-5 md:w-6" />
              </Button>
            </div>
          )}
          {address && (
            <p className="mb-2 text-xs font-normal leading-none text-white md:text-base">
              Connected Address:{' '}
              <span className="font-bold">{formatAddress1(address)}</span>
            </p>
          )}
          {!address ? (
            <p className="w-full text-center text-xs font-normal leading-tight text-white/80 md:text-sm">
              Connect your wallet to view and claim your token allocation.
            </p>
          ) : !reward ||
            reward?.totalReward == 0 ||
            (reward.claimableReward == 0 &&
              reward?.totalReward &&
              reward?.totalReward > reward?.claimedReward) ? (
            <p className="w-full text-xs font-normal text-[#EC5A5A] md:text-sm">
              You have no tokens available to claim at this moment.
            </p>
          ) : reward?.claimableReward ? (
            <p className="w-full text-xs font-normal text-[#FFDA00] md:text-sm">
              You can only claim tokens that have been allocated to your
              account.
            </p>
          ) : (
            <p className="w-full text-center text-xs font-normal text-white/80 md:text-sm">
              You have successfully claimed all your tokens.
            </p>
          )}
        </div>
        <Image
          src={ImgSpaceship}
          alt=""
          className="animate-ducks absolute -bottom-12 -right-0 w-[80px] select-none md:-bottom-2 md:-right-24 md:w-[136px]"
        />
      </div>
    </section>
  )
}

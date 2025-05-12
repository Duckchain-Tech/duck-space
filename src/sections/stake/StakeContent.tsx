'use client'
import { useEffect, useState } from 'react'
import Image from 'next/image'
import { twMerge } from 'tailwind-merge'

import { useTonAddress, useTonConnectUI } from '@tonconnect/ui-react'
import { useAppKitAccount, useAppKit } from '@reown/appkit/react'

import { isAddress } from 'web3-validator'

import { useStake, AprList } from './hooks'

import { Icon } from '@/sections/common/Icon'
import Button from '@/components/Button'
import { SubmitDialog } from '@/components/Popover/Dialog'

import { formatNumber } from '@/utils/formatNum'
import useContract from '@/hooks/useContract'
import { useStaking, useTon } from '@/hooks/ton/useTon'

import ImgDuckChain from '@/sections/images/duck_chain.png'
import ImgTon from '@/sections/images/ton.png'
import ImgDuckToken from '@/sections/images/duck.png'
import ImgEdit from './images/edit.png'
import SVGError from './images/error.svg'
import ImgReload from './images/reload.png'

import ImgPartner from './images/partner_banner.png'

function StakeTab() {
  const { chain, setChain } = useStake()
  return (
    <div className="mb-6 grid grid-cols-2 rounded-full bg-white/20 p-0.5">
      <Icon
        icon={ImgDuckChain}
        label="DuckChain"
        iconClass="w-5 select-none"
        className={twMerge(
          'flex cursor-pointer justify-center rounded-full py-2 font-bold',
          chain === 'duck' && 'bg-yellow text-black',
        )}
        onClick={() => setChain('duck')}
      />
      <Icon
        icon={ImgTon}
        label="TON Network"
        iconClass="w-5 select-none"
        className={twMerge(
          'flex cursor-pointer justify-center rounded-full py-2 font-bold',
          chain === 'ton' && 'bg-yellow text-black',
        )}
        onClick={() => setChain('ton')}
      />
    </div>
  )
}
function StakeInput() {
  const [isLoad, SetIsLoad] = useState<boolean>(false)
  const [isInput, setIsInput] = useState<boolean>(false)

  const { balanceof, duckBalanceof, chain, setStakeNum, stakeNum } = useStake()
  const { getJettonBalance } = useTon()
  const tonAddress = useTonAddress()

  const isInsufficient =
    (chain === 'ton' && duckBalanceof < Number(stakeNum)) ||
    (chain === 'duck' && balanceof < Number(stakeNum))

  const getMax = () => {
    if (chain === 'ton') {
      setStakeNum(duckBalanceof)
    } else {
      setStakeNum(balanceof)
    }
  }
  const relaodBalanceOf = async () => {
    if (isLoad) return
    SetIsLoad(true)
    await getJettonBalance(tonAddress)
    SetIsLoad(false)
  }
  return (
    <div className="mb-6">
      <div className="mb-2 text-2xl font-bold">Amount</div>
      <div
        className={twMerge(
          'grid cursor-pointer grid-cols-2 rounded-xl bg-[#222222] px-4 py-2 md:py-[0.875rem]',
          isInsufficient && 'border border-[#EC5A5A]',
          isInput && 'border border-yellow',
        )}
      >
        <input
          placeholder="0.00"
          className="bg-transparent text-2xl font-bold text-yellow outline-none placeholder:text-yellow/60 md:text-[2rem]"
          type="number"
          value={stakeNum}
          onBlurCapture={() => setIsInput(false)}
          onFocus={() => setIsInput(true)}
          onChange={(e: any) => setStakeNum(e.target.value)}
        />
        <div className="flex flex-col items-end">
          <div className="mb-2 flex items-center justify-end gap-1">
            <Icon
              icon={ImgDuckToken}
              label="$DUCK"
              iconClass="w-4 md:w-6"
              className="text-sm font-bold md:text-2xl"
            />
            {tonAddress && chain === 'ton' && (
              <Image
                src={ImgReload}
                alt=""
                className={twMerge(
                  'h-4 w-4 animate-none cursor-pointer md:h-6 md:w-6',
                  isLoad && 'animate-spin',
                )}
                onClick={() => relaodBalanceOf()}
              />
            )}
          </div>

          <div className="flex items-center justify-end gap-2">
            <p className="text-xs">
              Balance:{' '}
              <span className="text-xs font-bold md:text-sm">
                {formatNumber(
                  chain === 'ton' ? duckBalanceof : balanceof,
                  true,
                )}
              </span>
            </p>
            <div
              className="cursor-pointer rounded bg-yellow/20 px-1 py-0.5 text-xs font-bold text-yellow md:px-2 md:py-1"
              onClick={() => getMax()}
            >
              Max
            </div>
          </div>
        </div>
      </div>
      {isInsufficient && (
        <div className="mt-2 flex items-center justify-start gap-1">
          <SVGError className="w-6" />
          <span className="text-sm font-bold">Insufficient Balance</span>
        </div>
      )}
    </div>
  )
}
function StakeApr() {
  const { apr, setApr } = useStake()
  return (
    <div className="mb-6 grid grid-cols-3 gap-2 md:grid-cols-5">
      {AprList.map((item, index) => {
        return (
          <div className="relative" key={index} onClick={() => setApr(index)}>
            <div className="absolute left-0 top-0 rounded-br-lg rounded-tl-lg bg-gradient-to-r from-[#FF5403] to-[#FFBB00] p-1 text-[0.625rem]">
              APR: <span className="text-xs font-bold">{item.apr}</span>
            </div>
            <div
              className={twMerge(
                'box-border flex h-[4.25rem] cursor-pointer items-center justify-center rounded-lg bg-[#3C3B32]',
                apr === index && 'border-[2px] border-[#FFDA00]',
              )}
            >
              <div className="flex items-center justify-center gap-1 pt-[1.125rem]">
                {item.label}
                {item.label !== 'Flexible' && (
                  <span className="text-white/40">Days</span>
                )}
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
function StakeButton() {
  const {
    chain,
    stakeNum,
    receiveAddress,
    inputError,
    duckBalanceof,
    balanceof,
    setShowDialog,
    showDialog,
  } = useStake()

  const { address } = useAppKitAccount()
  const { open } = useAppKit()

  const tonAddress = useTonAddress()
  const [tonConnectUI] = useTonConnectUI()

  const isTon = chain === 'ton'

  return (
    <div>
      {chain === 'duck' && !address ? (
        <Button
          className="h-10 w-full rounded-xl bg-yellow text-[14px] font-semibold text-black"
          onClick={() => open()}
        >
          <Icon
            icon={ImgDuckChain}
            label="Connect DuckChain Wallet"
            iconClass="w-6"
            className="gap-2.5 font-bold"
          />
        </Button>
      ) : chain === 'ton' && !tonAddress ? (
        <Button
          className="h-10 w-full rounded-xl bg-yellow text-[14px] font-semibold text-black"
          onClick={() => tonConnectUI.openModal()}
        >
          <Icon
            icon={ImgTon}
            label="Connect TON Wallet"
            iconClass="w-6"
            className="gap-2.5 font-bold"
          />
        </Button>
      ) : (
        <Button
          className="h-10 w-full rounded-xl bg-yellow text-[14px] font-semibold text-black"
          disabled={
            !stakeNum ||
            (!isTon && balanceof < Number(stakeNum)) ||
            (isTon && duckBalanceof < Number(stakeNum)) ||
            (isTon && (!receiveAddress || inputError != ''))
          }
          onClick={() => setShowDialog(true)}
        >
          Stake
        </Button>
      )}
      <StakeDialog open={showDialog} onClose={() => setShowDialog(false)} />
    </div>
  )
}
function StakeReceive() {
  const { address } = useAppKitAccount()

  const { receiveAddress, setReceiveAddress, setInputError, inputError } =
    useStake()

  const checkAddress = (address: string) => {
    if (!address) return setInputError('')
    if (isAddress(address)) {
      setInputError('')
    } else {
      setInputError('Invalid Address')
    }
  }
  return (
    <div className="mb-6">
      <div className="mb-2 flex items-end justify-between text-2xl font-bold">
        To:{' '}
        <span className="text-xs font-normal text-[#EC5A5A] md:text-sm">
          {inputError}
        </span>
      </div>
      <input
        placeholder="Please enter DuckChain address"
        className={twMerge(
          'mb-2 w-full rounded-lg bg-[#222222] px-4 py-2 text-sm text-white outline-none placeholder:text-white/40 focus:border focus:border-yellow',
          receiveAddress && 'border border-[#52C41A]',
          inputError && 'border border-[#EC5A5A]',
        )}
        value={receiveAddress}
        onBlurCapture={(e: any) => checkAddress(e.target.value)}
        onChange={(e: any) => {
          setInputError('')
          setReceiveAddress(e.target.value)
        }}
      />
      <div className="flex items-center justify-between">
        <span
          className="cursor-pointer text-sm text-yellow underline"
          onClick={() => setReceiveAddress(address ?? '')}
        >
          {address && 'Use Connected Duckchain Address'}
        </span>
        <Icon
          icon={ImgEdit}
          label="Reset"
          iconClass="w-[14px]"
          className="cursor-pointer flex-row-reverse text-sm opacity-60"
          onClick={() => setReceiveAddress('')}
        />
      </div>
    </div>
  )
}
function StakeMain() {
  const { chain } = useStake()

  return (
    <div className="w-full rounded-xl bg-[#0D0C00] p-4 md:w-[630px] md:p-6">
      <StakeTab />
      <StakeInput />
      <StakeApr />
      {chain === 'ton' && <StakeReceive />}
      <StakeButton />
    </div>
  )
}
function StakeDialog({
  open,
  onClose,
}: {
  open: boolean
  onClose: () => void
}) {
  const { chain, stakeNum, receiveAddress, apr, allowanceNum } = useStake()

  const stakeTon = useStaking()

  const { stake, approve } = useContract()

  const isTon = chain === 'ton'
  const { address } = useAppKitAccount()

  const stakeDuck = async () => {
    if (isTon) {
      await stakeTon()
    } else {
      if (allowanceNum < Number(stakeNum)) {
        await approve(Number(stakeNum))
        await stake(apr, Number(stakeNum))
      } else {
        await stake(apr, Number(stakeNum))
      }
    }
  }
  return (
    <SubmitDialog open={open} onClose={onClose} className="border-noneƒ">
      <div className="p-6 text-sm font-bold md:p-10 md:text-lg">
        <h2 className="mb-6 text-center text-lg font-bold md:text-2xl">
          Confirm Staking Details
        </h2>
        <div className="mb-4 flex items-center justify-between">
          <span>$DUCK Amount</span>
          <Icon
            icon={ImgDuckToken}
            label={formatNumber(Number(stakeNum))}
            iconClass="w-4"
            className="text-yellow"
          />
        </div>
        <div className="mb-4 flex items-center justify-between">
          <span>Duration</span>
          <span>{AprList[apr].label}</span>
        </div>
        <div className="mb-4 flex items-center justify-between">
          <span>Esti. APY</span>
          <span>{AprList[apr].apr}</span>
        </div>
        <div className="mb-6">
          <p className="mb-1">DuckChain Address:</p>
          <p className="text-xs font-normal text-white/60 md:text-sm">
            {isTon ? receiveAddress : address}
          </p>
        </div>
        <Button
          className="h-10 w-full rounded-xl bg-yellow font-bold text-black md:h-14"
          onClick={() => stakeDuck()}
        >
          Confirm
        </Button>
      </div>
    </SubmitDialog>
  )
}

export default function StakeContent() {
  return (
    <section className="relative mb-8 flex w-full flex-col items-center pt-20 text-white md:pt-24 md:text-left">
      <h2 className="text-center font-[EXO2] text-2xl font-bold md:mb-6 md:text-3xl md:leading-[3rem]">
        Stake $DUCK & Earn
      </h2>
      <StakeMain />
      <Image
        src={ImgPartner}
        alt=""
        className="cursor-pointer p-4 md:mt-4 md:w-[630px] md:p-0"
        onClick={() =>
          window.open('https://dapp.hashpowerx.com/duck?from=website', '_blank')
        }
      />
    </section>
  )
}

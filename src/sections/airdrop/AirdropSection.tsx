'use client'
import { useState } from 'react'
import Image, { StaticImageData } from 'next/image'
import { useRouter } from 'next/navigation'
import { twMerge } from 'tailwind-merge'

import { useEvm } from './hooks'
import { useDisconnect } from '@reown/appkit/react'
// import TonWeb from 'tonweb'
import { isAddress } from 'web3-validator'

import {
  useAirdropDetail,
  useSign,
  useAirdroBoost,
  useAirdroClaim,
} from './hooks'
import { formatNumber } from '../../utils/formatNum'

import EvmButton from '../../components/evmBotton/index'
import Button from '../../components/Button/index'
import { Icon, ColumnText } from '../common/Icon'

import ImgPoint from './images/point.png'
import ImgUnConnect from './images/unConnect.png'
import SvgDashed from './images/dashed.svg'
import ImgDcuk from './images/duck.png'
import ImgWallet from './images/wallet.png'
import ImgDuckChain from './images/duckchain.png'
import ImgBack from './images/back.png'
import ImgCoinLess from './images/coin_less.png'
import ImgCoinMore from './images/coin_more.png'
import SvgLoginOut from './images/loginout.svg'
import ImgError from './images/error.png'
import SvgArrow from './images/arrow.svg'
import ImgAddressIcon from './images/address_icon.png'
import ImgClaimSucceful from './images/claim_succeful.png'

function AirdropTitle() {
  return (
    <h2 className="text-center font-[EXO2Itaic] text-[1.2rem] font-extrabold md:text-[2.5rem] md:leading-[3rem]">
      <span className="text-yellow">$DUCK</span> AIRDROP CLAIM ENDED
    </h2>
  )
}
function AirdropTabItem({
  step,
  label,
  className,
}: {
  step: number
  label: string
  className?: string
}) {
  return (
    <div
      className={twMerge(
        'flex items-center justify-start gap-1 font-bold',
        className,
      )}
    >
      <div className="flex h-4 w-4 items-center justify-center rounded-full bg-yellow text-xs text-black md:h-6 md:w-6">
        {step}
      </div>
      <div className="text-sm text-yellow md:text-base">{label}</div>
    </div>
  )
}
function AirdropTab() {
  const { currentStep } = useEvm()
  return (
    <div className="flex items-center justify-center gap-4 rounded-[2rem] border border-white/10 bg-[#1A1A1A] px-4 py-2 text-center font-bold text-yellow md:py-3">
      Stay Connected For Future Opportunities And Updates.
      {/* <AirdropTabItem step={1} label="Check Airdrop" />
      <Image
        src={ImgPoint}
        alt=""
        className={twMerge(
          'h-[1.125rem] w-[1.125rem]',
          currentStep !== 2 && 'opacity-30',
        )}
      />
      <AirdropTabItem
        step={2}
        label="Claim $DUCK"
        className={currentStep !== 2 ? 'opacity-30' : ''}
      /> */}
    </div>
  )
}
function AirdroplUnConnect() {
  const router = useRouter()
  return (
    <div className="-mt-5 flex flex-col">
      <Image src={ImgUnConnect} alt="" className="w-[17.5rem]" />
      <p className="mb-4 text-center font-[EXO2] text-sm font-medium text-white/60">
        The airdrop claim period has ended.
        <br />
        Thank you for being part of DuckChain!
      </p>
      <Button
        className="h-10 w-full rounded-xl bg-yellow text-[14px] font-semibold text-black"
        onClick={() => router.push('/')}
      >
        Back to Home
      </Button>
      {/* <EvmButton className="w-full bg-yellow font-bold text-primary" /> */}
    </div>
  )
}
function AirdropStepOne() {
  const { setCurrentStep, setEvmAddress, airdropDetail } = useEvm()
  const { disconnect } = useDisconnect()
  return (
    <div className="flex w-full flex-col gap-4">
      <div className="flex w-full flex-col gap-2 rounded-xl border border-[#FFFFFF14] bg-[#1A1A1A] p-3 text-center">
        <p className="font-[EXO2] font-medium text-white/60">
          Total $DUCK Claimable
        </p>
        <div className="text-[2rem] font-bold leading-[2.75rem] text-yellow">
          {formatNumber(airdropDetail.unclaimed.claimable ?? 0)}
        </div>
        <SvgDashed />
        <div className="flex flex-col gap-2">
          <ColumnText
            text="Available at Public Mainnet"
            icon={ImgDcuk}
            label={formatNumber(
              airdropDetail.unclaimed.available_at_public ?? 0,
            )}
            className="font-bold"
            iconClass="w-[1.125rem]"
          />
          <ColumnText
            text="Claimed"
            icon={ImgDcuk}
            label={formatNumber(airdropDetail.claimed.total ?? 0)}
            className="font-bold"
            iconClass="w-[1.125rem]"
          />
        </div>
      </div>
      <Button
        className="h-10 rounded-xl bg-white font-bold text-primary"
        onClick={() => {
          setEvmAddress('')
          disconnect()
        }}
      >
        <Icon
          icon={ImgWallet}
          label="Switch Wallet"
          className="text-sm font-semibold"
          iconClass="w-[1.125rem]"
        />
      </Button>
      {airdropDetail.unclaimed.claimable > 0 && (
        <Button
          className="h-10 rounded-xl bg-yellow font-bold text-primary"
          onClick={() => setCurrentStep(2)}
        >
          <Icon
            icon={ImgDuckChain}
            label="Claim $DUCK"
            className="text-sm font-semibold"
            iconClass="w-[1.125rem]"
          />
        </Button>
      )}
    </div>
  )
}
function AirdropStepSecondItem({
  label,
  value,
  icon,
  type,
  onClick,
}: {
  label: React.ReactNode
  value: string
  icon: StaticImageData
  type: string
  onClick: () => void
}) {
  const { claimType } = useEvm()
  return (
    <div
      className={twMerge(
        'relative flex cursor-pointer flex-col gap-2 rounded-xl border bg-[#1A1A1A] p-2.5 text-center transition-all duration-300 hover:bg-[#242424]',
        type === claimType ? 'border-yellow' : 'border-[#FFFFFF14]',
      )}
      onClick={onClick}
    >
      {type === 'boost' && (
        <span className="absolute -right-2 -top-3 rounded-lg bg-[#FF5800] px-1.5 py-1 text-xs font-bold">
          +35%
        </span>
      )}
      <h2 className="font-bold text-yellow">{value} $DUCK</h2>
      <Image src={icon} alt="" />
      {/* <p className="text-sm font-medium text-white/60">{label}</p> */}
    </div>
  )
}

function AirdropStepSecond() {
  const { airdropDetail } = useEvm()

  const [inputError, steInputError] = useState<string>('')

  // const Address = TonWeb.utils.Address

  const {
    setClaimType,
    claimType,
    setEvmAddress,
    setCurrentStep,
    tonAddress,
    setTonAddress,
    setIsSubmit,
  } = useEvm()
  const { disconnect } = useDisconnect()

  const claim = async (address: string) => {
    if (!isAddress(address)) {
      return steInputError('Invalid Address')
    } else {
      setIsSubmit(true)
    }
  }
  const checkAddress = (address: string) => {
    if (!address) return steInputError('')
    if (!isAddress(address)) {
      steInputError('Invalid Address')
    }
  }
  return (
    <div className="flex flex-col gap-4">
      <div className="grid grid-cols-1 gap-4">
        {/* <AirdropStepSecondItem
          icon={ImgCoinMore}
          label={
            <p>
              Claim on 5th Feb for{' '}
              <span className="font-semibold text-yellow">+35%</span> Bonus!
            </p>
          }
          value={formatNumber(airdropDetail.unclaimed.claimable * 1.35)}
          type="boost"
          onClick={() => setClaimType('boost')}
        /> */}
        <AirdropStepSecondItem
          icon={ImgCoinLess}
          label="Claim now, but without the 35% bonus."
          value={formatNumber(airdropDetail.unclaimed.claimable)}
          type="claim"
          onClick={() => setClaimType('claim')}
        />
      </div>
      {claimType === 'boost' ? (
        <div className="flex items-center justify-between gap-4">
          <Button
            className="h-[2.625rem] flex-grow rounded-xl bg-yellow text-sm font-semibold text-black"
            onClick={() => setIsSubmit(true)}
            disabled={!airdropDetail.unclaimed.claimable}
          >
            Select
          </Button>
          <div
            className="cursor-pointer"
            onClick={() => {
              disconnect()
              setCurrentStep(1)
              setEvmAddress('')
            }}
          >
            <SvgLoginOut />
          </div>
        </div>
      ) : (
        <>
          <div className="flex flex-col gap-1">
            <p className="h-[0.875rem] text-end text-xs text-[#EC5A5A]">
              {inputError}
            </p>
            <input
              className={twMerge(
                'h-[2.625rem] overflow-hidden rounded-xl bg-[#222222] px-4 text-sm outline-none transition-all duration-300 placeholder:text-xs hover:bg-[#2C2C2C] focus:border focus:border-yellow',
                inputError && 'border border-[#EC5A5A] text-[#EC5A5A]',
              )}
              placeholder="Enter DuckChain Address"
              value={tonAddress}
              onFocus={() => steInputError('')}
              onBlurCapture={(e: any) => checkAddress(e.target.value)}
              onChange={(e: any) => {
                steInputError('')
                setTonAddress(e.target.value)
              }}
            />
          </div>
          <p className="text-center text-sm text-white/60">
            Please note that the address to be filled in is the{' '}
            <span className="text-yellow">DuckChain address</span>, not the TON
            address.
          </p>
          <Button
            className="h-[2.625rem] flex-grow rounded-xl bg-yellow text-sm font-semibold text-black"
            disabled={
              !tonAddress ||
              !airdropDetail.unclaimed.claimable ||
              inputError !== ''
            }
            onClick={() => claim(tonAddress)}
          >
            Claim
          </Button>
        </>
      )}
    </div>
  )
}
function AirdropDetail() {
  const { addressEvm, currentStep, setCurrentStep } = useEvm()

  return (
    <div className="relative flex w-full flex-col items-center rounded-xl border border-white/10 bg-[#0D0C00] p-4 md:mx-0 md:w-[25.5rem] md:p-6">
      {currentStep === 2 && (
        <Image
          src={ImgBack}
          alt=""
          className="absolute left-4 top-4 w-6 cursor-pointer select-none"
          onClick={() => setCurrentStep(1)}
        />
      )}
      <div className="flex w-full items-center justify-center">
        {currentStep === 2 && (
          <p className="mb-4 text-center text-sm font-medium text-white/60">
            Total $DUCK Claimable
          </p>
        )}
      </div>
      <AirdroplUnConnect />
      {/* {!addressEvm ? (
        <AirdroplUnConnect />
      ) : currentStep === 1 ? (
        <AirdropStepOne />
      ) : (
        <AirdropStepSecond />
      )} */}
    </div>
  )
}
function AirdropBoostSubmit() {
  const [step, setStep] = useState<number>(1)
  const [boostNum, setBoostNum] = useState<number>(0)

  const { addressEvm, setIsSubmit, setCurrentStep, airdropDetail } = useEvm()

  // const { sign } = useSign()
  const { trigger: stake } = useAirdroBoost()
  const { trigger } = useAirdropDetail()

  const close = () => {
    if (step === 1) {
      setIsSubmit(false)
    } else {
      setCurrentStep(1)
      setIsSubmit(false)
    }
  }
  const boost = async () => {
    setBoostNum(airdropDetail.unclaimed.claimable * 1.35)
    // const signature = await sign()
    const signature = ''
    if (signature) {
      const res = await stake({ address: addressEvm, signature })
      if (res) {
        await trigger({ address: addressEvm })
        setStep(2)
      }
    }
  }
  return (
    <div className="flex w-[17.25rem] flex-col gap-4 text-white">
      <h2 className="text-center text-xl font-bold">
        {step === 1 ? 'Confirm Boost' : 'Boost Confirmed!'}
      </h2>
      <div className="flex items-center justify-center gap-3">
        <Image src={ImgCoinLess} alt="" className="w-[7.125rem] select-none" />
        <SvgArrow />
        <Image src={ImgCoinMore} alt="" className="w-[7.125rem] select-none" />
      </div>
      {step === 1 ? (
        <p className="text-center text-xs font-bold leading-[1.125rem]">
          You&apos;ll receive an <span className="text-yellow">35% bonus</span>,
          increasing your airdrop to{' '}
          <span className="text-yellow">
            {formatNumber(airdropDetail.unclaimed.claimable * 1.35)} $DUCK
          </span>
          . The boosted amount
          <br />
          will be available to claim on{' '}
          <span className="text-yellow">5th Feb</span>.
        </p>
      ) : (
        <p className="text-center text-xs font-bold leading-[1.125rem]">
          <span className="text-yellow">{formatNumber(boostNum)} $DUCK</span>{' '}
          (+35% Boosted) will be available to claim on{' '}
          <span className="text-yellow">5th Feb</span>.
        </p>
      )}

      {step === 1 && (
        <Button
          className="h-[2.625rem] flex-grow rounded-xl bg-yellow text-sm font-semibold text-black"
          onClick={() => boost()}
        >
          Confirm
        </Button>
      )}
      <Button
        className={twMerge(
          'h-[2.625rem] flex-grow rounded-xl text-sm font-semibold',
          step === 1 ? 'bg-[#3D3D3D] text-white' : 'bg-yellow text-black',
        )}
        onClick={() => close()}
      >
        Close
      </Button>
    </div>
  )
}
function AirdropClainSubmit() {
  const [claimNum, setClaimNum] = useState<number>(0)
  const [step, setStep] = useState<number>(1)

  const { setIsSubmit, setCurrentStep, tonAddress, airdropDetail, addressEvm } =
    useEvm()

  const { trigger: claim } = useAirdroClaim()
  // const { sign } = useSign()
  const { trigger } = useAirdropDetail()

  const close = () => {
    if (step === 1) {
      setIsSubmit(false)
    } else {
      setCurrentStep(1)
      setIsSubmit(false)
    }
  }
  const submit = async () => {
    setClaimNum(airdropDetail.unclaimed.claimable - 50)
    // const signature = await sign()
    const signature = ''
    if (signature) {
      const res = await claim({
        address: addressEvm,
        signature,
        claimAddress: tonAddress,
      })
      if (res) {
        await trigger({ address: addressEvm })
        setStep(2)
      }
    }
  }
  return (
    <div
      className={twMerge(
        'flex w-[17.25rem] flex-col gap-4 text-white',
        step === 1 ? 'w-full' : 'w-[17.25rem]',
      )}
    >
      <h2 className="text-center text-xl font-bold">
        {step === 1 ? 'Check the Details!' : 'Succussfully Claimed!'}
      </h2>
      {step === 1 ? (
        <>
          <div className="claimItem rounded-xl p-3">
            <Icon
              icon={ImgAddressIcon}
              label={
                <div className="flex flex-col gap-1">
                  <p className="text-xs text-white/60">$DUCK Deposit Address</p>
                  <p className="w-[12.75rem] truncate text-sm">{tonAddress}</p>
                </div>
              }
              iconClass="w-10"
              className=""
            />
          </div>
          <div className="claimItem flex flex-col gap-4 rounded-xl p-3">
            <ColumnText
              text="Claim Balance:"
              icon={ImgDcuk}
              label={formatNumber(airdropDetail.unclaimed.claimable)}
              className="font-bold"
              iconClass="w-[1.125rem]"
            />
            <ColumnText
              text="Claim Fee:"
              icon={ImgDcuk}
              label={'50'}
              className="font-bold"
              iconClass="w-[1.125rem]"
            />
            <ColumnText
              text="Total:"
              icon={ImgDcuk}
              label={
                airdropDetail.unclaimed.claimable >= 50
                  ? formatNumber(airdropDetail.unclaimed.claimable - 50)
                  : 0
              }
              className="font-bold text-yellow"
              iconClass="w-[1.125rem]"
            />
          </div>
        </>
      ) : (
        <>
          <Image src={ImgClaimSucceful} alt="" className="w-full" />
          <p className="text-center text-xs font-bold leading-[1.125rem]">
            Your On-Chain Claim request has been
            <br />
            submitted.{' '}
            <span className="text-yellow">
              {' '}
              {formatNumber(claimNum)} $DUCK
            </span>{' '}
            tokens will be
            <br />
            sent to your wallet shortly.
          </p>
        </>
      )}

      {step === 1 && (
        <Button
          className="h-[2.625rem] flex-grow rounded-xl bg-yellow text-sm font-semibold text-black"
          onClick={() => submit()}
          disabled={airdropDetail.unclaimed.claimable <= 50}
        >
          Claim
        </Button>
      )}
      <Button
        className={twMerge(
          'h-[2.625rem] flex-grow rounded-xl text-sm font-semibold',
          step === 1 ? 'bg-[#3D3D3D] text-white' : 'bg-yellow text-black',
        )}
        onClick={() => close()}
      >
        Close
      </Button>
    </div>
  )
}

function AirdropSubmit() {
  const { claimType } = useEvm()
  return (
    <div className="relative flex flex-col items-center rounded-xl border border-white/10 bg-[#0D0C00] p-6 md:w-[25.5rem]">
      {claimType === 'boost' ? <AirdropBoostSubmit /> : <AirdropClainSubmit />}
    </div>
  )
}
export default function AirdropContent() {
  // const {
  //   isSubmit,
  //   addressEvm,
  //   setAirdropDetail,
  //   setCurrentStep,
  //   setIsSubmit,
  //   setTonAddress,
  // } = useEvm()
  // const { trigger } = useAirdropDetail()
  // useEffect(() => {
  //   if (addressEvm) {
  //     trigger({ address: addressEvm })
  //   } else {
  //     setAirdropDetail({
  //       unclaimed: {
  //         total: 0,
  //         claimable: 0,
  //         available_at_public: 0,
  //       },
  //       claimed: {
  //         total: 0,
  //         claimed_list: [],
  //       },
  //     })
  //     setCurrentStep(1)
  //     setIsSubmit(false)
  //     setTonAddress('')
  //   }
  // }, [addressEvm])

  return (
    <section className="relative w-full pt-24 text-white md:text-left">
      <div className="mx-4 flex flex-col items-center gap-6 md:mx-0">
        <AirdropTitle />
        <AirdropTab />
        <AirdropDetail />
        {/* {isSubmit && addressEvm ? <AirdropSubmit /> : <AirdropDetail />} */}
      </div>
    </section>
  )
}

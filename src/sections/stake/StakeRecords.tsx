'use client'
import { useEffect } from 'react'
import { twMerge } from 'tailwind-merge'
import Image from 'next/image'

import { useAppKitAccount, useAppKit } from '@reown/appkit/react'

import { recordsType, AprList, useStake, StakeType } from './hooks'
import useContract from '@/hooks/useContract'

import { Icon } from '@/sections/common/Icon'

import { formatNumber } from '@/utils/formatNum'
import { formatTimestampSimbel } from '@/utils/formatTime'
import { formatAddress } from '@/utils/formatter'

import ImgDuckToken from '@/sections/images/duck.png'
import Button from '@/components/Button'

import ImgUnStake from './images/unstake.png'
import ImgUnConnect from './images/unconnect.png'

function StakeRecordstab() {
  const { currentRecords, setCurrentRecords, stakeList, setSelectList } =
    useStake()

  const { address } = useAppKitAccount()
  useEffect(() => {
    if (stakeList?.length && address) {
      if (currentRecords === 0) {
        setSelectList(stakeList)
      } else {
        setSelectList(
          stakeList.filter(
            (item) => Number(item.stakeType) == currentRecords - 1,
          ),
        )
      }
    }
  }, [currentRecords, stakeList])
  return (
    <div className="sticky top-16 mb-4 grid w-full grid-cols-3 gap-2 bg-[#0D0C00] px-4 md:w-[640px] md:grid-cols-6 md:bg-transparent md:px-0">
      {recordsType.map((item, index) => {
        return (
          <div
            key={index}
            className={twMerge(
              'flex cursor-pointer select-none items-center justify-center rounded-lg border border-white/40 py-1.5 text-sm font-bold',
              currentRecords === index && 'bg-yellow text-black',
            )}
            onClick={() => setCurrentRecords(index)}
          >
            {item}
          </div>
        )
      })}
    </div>
  )
}
function StakeRecordItem(props: StakeType) {
  const {
    ith,
    startTime,
    stakeAmount,
    stakeType,
    isExit,
    endTime,
    apr,
    reward,
  } = props

  const { claim } = useContract()

  const claimReward = async (ith: number) => {
    console.log(ith)

    await claim(ith)
  }
  return (
    <div className="flex justify-between gap-6 px-8 py-3 font-bold">
      <Icon
        icon={ImgDuckToken}
        label={formatNumber(stakeAmount ?? 0)}
        className="w-[112px] text-yellow"
        iconClass="w-5"
      />
      <div className="w-[80px] text-yellow">{apr}%</div>
      <Icon
        icon={ImgDuckToken}
        label={formatNumber(reward ?? 0)}
        className="w-[110px] justify-end"
        iconClass="w-5"
      />
      <div className="w-[70px] text-end">
        {AprList[Number(stakeType)].label +
          (Number(stakeType) > 0 ? ' Days' : '')}
      </div>
      <div className="w-[140px] text-end text-sm text-white/60">
        {formatTimestampSimbel(endTime)}
      </div>
      <div className="flex-grow">
        <Button
          className=" h-6 w-16 bg-yellow text-xs text-black"
          disabled={isExit || endTime >= Date.now()}
          onClick={() => claimReward(ith)}
        >
          Claim
        </Button>
      </div>
    </div>
  )
}
function StakeRecordMain() {
  const { open } = useAppKit()
  const { address } = useAppKitAccount()
  const { stakeTotal, selectList } = useStake()

  return (
    <div className="hidden w-full rounded-[20px] border border-white/20 bg-[#FFFFFF1F] py-3 backdrop-blur-lg md:block md:w-[758px]">
      <div className="mb-4 flex items-center justify-between px-4 md:px-8">
        <div className="flex items-center justify-start gap-1 text-xs font-bold md:text-xl">
          Total Staked:
          <Icon
            icon={ImgDuckToken}
            label={formatNumber(stakeTotal ?? 0)}
            iconClass="w-5"
            className="text-yellow"
          />
        </div>
        {address ? (
          <div className="text-xs md:text-base">
            Address: {formatAddress(address)}
          </div>
        ) : (
          <div
            className="cursor-pointer font-bold underline"
            onClick={() => open()}
          >
            Connect DuckChain Address
          </div>
        )}
      </div>
      <div className="flex justify-between gap-6 bg-[#FFFFFF14] px-8 py-3">
        <div className="w-[112px]">My Staked</div>
        <div className="w-[80px]">APR</div>
        <div className="w-[110px] text-end">Expected Yield</div>
        <div className="w-[70px] text-end">Duration</div>
        <div className="w-[140px] text-end">End at</div>
        <div className="flex-grow"></div>
      </div>
      <div className="flex h-[240px] flex-col  items-center  overflow-y-auto ">
        {!address ? (
          <div className="my-12 flex flex-col items-center gap-2">
            <Image src={ImgUnConnect} alt="" className="w-14 md:w-[100px]" />
            <p>Connect DuckChain Address First</p>
          </div>
        ) : selectList.length === 0 ? (
          <div className="my-12 flex flex-col items-center gap-2">
            <Image src={ImgUnStake} alt="" className="w-14 md:w-[100px]" />
            <p>No Staking Record</p>
          </div>
        ) : (
          selectList.map((item, index) => {
            return <StakeRecordItem {...item} key={index} />
          })
        )}
      </div>
    </div>
  )
}
function StakeSimbel({
  label,
  value,
  tokenNum,
  className,
  isSketon,
}: {
  label: string
  value?: React.ReactNode
  tokenNum?: number
  className?: string
  isSketon?: boolean
}) {
  return (
    <div
      className={twMerge(
        'flex items-center justify-between border-b border-dashed border-white/10 py-2 text-sm',
        className,
      )}
    >
      <span className="text-white/60">{label}</span>
      {isSketon ? (
        <div className="h-5 w-20 animate-pulse rounded bg-white/10" />
      ) : value ? (
        <span>{value}</span>
      ) : (
        <Icon
          icon={ImgDuckToken}
          label={formatNumber(tokenNum ?? 0) + ' $DUCK'}
          className="font-bold text-[#FFDA00]"
          iconClass="w-[1.125rem]"
        />
      )}
    </div>
  )
}

function StakeRecordPhone() {
  const { open } = useAppKit()
  const { address } = useAppKitAccount()
  const { selectList, stakeTotal } = useStake()

  const { claim } = useContract()

  const claimReward = async (ith: number) => {
    // console.log(ith)
    await claim(ith)
  }
  return (
    <div className="flex flex-col gap-2 md:hidden">
      <div className="mb-4 flex items-center justify-between px-4 md:px-8">
        <div className="flex items-center justify-start gap-1 text-xs font-bold md:text-xl">
          Total Staked:
          <Icon
            icon={ImgDuckToken}
            label={formatNumber(stakeTotal ?? 0)}
            iconClass="w-5"
            className="text-yellow"
          />
        </div>
        {address ? (
          <div className="text-xs md:text-base">
            Address: {formatAddress(address)}
          </div>
        ) : (
          <div
            className="cursor-pointer text-xs font-bold underline md:text-base"
            onClick={() => open()}
          >
            Connect DuckChain Address
          </div>
        )}
      </div>
      {!address ? (
        <div className="my-12 flex flex-col items-center gap-2">
          <Image src={ImgUnConnect} alt="" className="w-[100px]" />
          <p>Connect DuckChain Address First</p>
        </div>
      ) : selectList.length === 0 ? (
        <div className="my-12 flex flex-col items-center gap-2">
          <Image src={ImgUnStake} alt="" className="w-[100px]" />
          <p>No Staking Record</p>
        </div>
      ) : (
        selectList.map((item, index) => {
          return (
            <div
              key={index}
              className="mx-3 flex flex-col gap-3 rounded-xl border border-[#FFFFFF1F] bg-[#FFFFFF0A] p-3 md:hidden"
            >
              <div className="flex items-center justify-between">
                <Icon
                  icon={ImgDuckToken}
                  label="$DUCK"
                  iconClass="w-7"
                  className="font-semibold"
                />
                <Button
                  className="flex h-6 w-14 items-center justify-center rounded-lg bg-yellow px-3 text-xs font-bold leading-tight text-black"
                  disabled={item.isExit || item.endTime >= Date.now()}
                  onClick={() => claimReward(item.ith)}
                >
                  Claim
                </Button>
              </div>
              <div className="flex flex-col ">
                <StakeSimbel
                  label="End at"
                  value={formatTimestampSimbel(item.endTime)}
                />
                <StakeSimbel
                  label="My Staked"
                  tokenNum={item.stakeAmount ?? 0}
                />
                <StakeSimbel
                  label="Duration"
                  value={
                    AprList[Number(item.stakeType)].label +
                    (Number(item.stakeType) > 0 ? ' Days' : '')
                  }
                />
                <StakeSimbel label="APR" value={item.apr + '%'} />
                <StakeSimbel
                  label="Expected Yield"
                  tokenNum={item.reward}
                  className="border-none"
                />
              </div>
            </div>
          )
        })
      )}
    </div>
  )
}
export default function StakeRecords() {
  return (
    <section className="relative flex w-full flex-col items-center pb-28 text-white md:text-left">
      <h2 className="mb-4 text-center font-[EXO2] text-2xl font-bold md:mb-6 md:text-3xl md:leading-[3rem]">
        Staking Details
      </h2>
      <div className="flex w-full flex-col justify-start md:w-auto">
        <StakeRecordstab />
        <StakeRecordMain />
        <StakeRecordPhone />
      </div>
    </section>
  )
}

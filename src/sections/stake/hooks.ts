'use client'
import { create } from 'zustand'
import useSWRMutation from 'swr/mutation'
import { useEffect } from 'react'
import request from '@/utils/request'

export const AprList = [
  { apr: '5%', label: 'Flexible' },
  { apr: '8%', label: '14' },
  { apr: '15%', label: '30' },
  { apr: '25%', label: '90' },
  { apr: '40%', label: '180' },
]
export const recordsType = [
  'All',
  'Flexible',
  '14 Days',
  '30 Days',
  '90 Days',
  '180 Days',
]

export interface StakeType {
  ith: number
  startTime: number
  stakeAmount: number
  stakeType: string
  isExit: boolean
  endTime: number
  apr: number
  reward: number
}
export const useStake = create<{
  chain: string
  apr: number
  currentRecords: number
  stakeList: StakeType[]
  selectList: StakeType[]
  stakeTotal: number
  allowanceNum: number
  balanceof: number
  duckBalanceof: number
  receiveAddress: string
  stakeNum: string | number
  inputError: string
  showDialog: boolean
  setChain: (chain: string) => void
  setApr: (apr: number) => void
  setCurrentRecords: (currentRecords: number) => void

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
  setStakeList: (stakeList: StakeType[]) => void
  setSelectList: (selectList: StakeType[]) => void
  setStakeTotal: (stakeTotal: number) => void
  setAllowanceNum: (allowanceNum: number) => void
  setBalanceof: (balanceof: number) => void
  setDuckBalanceOf: (balanceof: number) => void
  setReceiveAddress: (receiveAddress: string) => void
  setStakeNum: (stakeNum: string | number) => void
  setInputError: (inputError: string) => void
  setShowDialog: (showDialog: boolean) => void
}>((set) => ({
  chain: 'duck',
  apr: 0,
  currentRecords: 0,
  stakeList: [],
  selectList: [],
  stakeTotal: 0,
  allowanceNum: 0,
  balanceof: 0,
  duckBalanceof: 0,
  receiveAddress: '',
  stakeNum: '',
  inputError: '',
  showDialog: false,
  setChain: (chain) => set({ chain }),
  setApr: (apr) => set({ apr }),
  setCurrentRecords: (currentRecords) => set({ currentRecords }),
  setStakeList: (stakeList) => set({ stakeList }),
  setSelectList: (selectList) => set({ selectList }),
  setStakeTotal: (stakeTotal) => set({ stakeTotal }),
  setAllowanceNum: (allowanceNum) => set({ allowanceNum }),
  setBalanceof: (balanceof) => set({ balanceof }),
  setDuckBalanceOf: (duckBalanceof) => set({ duckBalanceof }),
  setReceiveAddress: (receiveAddress) => set({ receiveAddress }),
  setStakeNum: (stakeNum) => set({ stakeNum }),
  setInputError: (inputError) => set({ inputError }),
  setShowDialog: (showDialog) => set({ showDialog }),
}))

export function useGetCode() {
  return useSWRMutation<
    boolean,
    any,
    string,
    { tonAddress: string; evmAddress: string }
  >(
    '/web/ton/stake/wallet/Id',
    async (url, options) => await request<boolean>(url, { body: options.arg }),
  )
}

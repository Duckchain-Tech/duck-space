'use client'
import { create } from 'zustand'
import useSWRMutation from 'swr/mutation'
import { useEffect } from 'react'
import request from '@/utils/request'

export const useEvm = create<{
  addressEvm: string
  currentStep: number
  claimType: string
  tonAddress: string
  isSubmit: boolean
  airdropDetail: DetailType
  setEvmAddress: (addressEvm: string) => void
  setCurrentStep: (currentStep: number) => void
  setClaimType: (claimType: string) => void
  setTonAddress: (tonAddress: string) => void
  setIsSubmit: (isSubmit: boolean) => void
  setAirdropDetail: (airdropDetail: DetailType) => void
}>((set) => ({
  addressEvm: '',
  currentStep: 1,
  claimType: 'claim',
  tonAddress: '',
  isSubmit: false,
  airdropDetail: {
    unclaimed: {
      total: 0,
      claimable: 0,
      available_at_public: 0,
    },
    claimed: {
      total: 0,
      claimed_list: [],
    },
  },
  setEvmAddress: (addressEvm) => set({ addressEvm }),
  setCurrentStep: (currentStep) => set({ currentStep }),
  setClaimType: (claimType) => set({ claimType }),
  setTonAddress: (tonAddress) => set({ tonAddress }),
  setIsSubmit: (isSubmit) => set({ isSubmit }),
  setAirdropDetail: (airdropDetail) => set({ airdropDetail }),
}))

interface DetailType {
  unclaimed: {
    total: number
    claimable: number
    available_at_public: number
  }
  claimed: {
    total: number
    claimed_list: []
  }
}

export function useAirdropDetail() {
  const { setAirdropDetail } = useEvm()
  const res: any = useSWRMutation<boolean, any, string, { address: string }>(
    '/web/info',
    async (url, options) => await request<boolean>(url, { body: options.arg }),
  )
  const { data } = res
  useEffect(() => {
    if (data) {
      setAirdropDetail(data)
    }
  }, [data])
  return res
}

export function useAirdroBoost() {
  return useSWRMutation<
    boolean,
    any,
    string,
    { address: string; signature: string }
  >(
    '/web/staking',
    async (url, options) => await request<boolean>(url, { body: options.arg }),
  )
}
export function useAirdroClaim() {
  return useSWRMutation<
    boolean,
    any,
    string,
    { address: string; signature: string; claimAddress: string }
  >(
    '/web/collect',
    async (url, options) => await request<boolean>(url, { body: options.arg }),
  )
}
export function useSign() {
  // const { addressEvm } = useEvm()
  // const sign = async () => {
  //   //   const signature = await web3.eth.personal.sign(
  //   //     '0x57656c636f6d6520746f204475636b436861696e',
  //   //     addressEvm,
  //   //     '',
  //   //   )
  //   if (!window.ethereum) {
  //     throw new Error('Ethereum provider not found. Please install MetaMask.')
  //   }
  //   // @ts-ignore
  //   const signature = await window.ethereum.request({
  //     method: 'personal_sign',
  //     params: ['0x57656c636f6d6520746f204475636b436861696e', addressEvm],
  //   })
  //   return signature
  // }
  // return { sign }
}

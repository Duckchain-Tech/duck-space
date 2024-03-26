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

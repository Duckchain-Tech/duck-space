'use client'
import {
  useAppKitAccount,
  useAppKitProvider,
  useAppKitNetwork,
} from '@reown/appkit/react'

import { ethers } from 'ethers'

import { erc20Abi, erc20Address } from './Erc20'
import { stakeAbi, stakeAddress } from './stake'
import { abi, cliffClaim1 } from './cliffClaim'

import { useStake } from '@/sections/stake/hooks'

import { showError, showSucc } from '@/components/Popover/Message'
import { useState } from 'react'

let signer: any = null
let provider: any

export default function useContract() {
  const {
    setAllowanceNum,
    setStakeList,
    setStakeTotal,
    setBalanceof,
    setShowDialog,
  } = useStake()

  if (!window?.ethereum) {
    console.log('MetaMask not installed; using read-only defaults')
    const rpcUrl = 'https://rpc.duckchain.io' //
    provider = new ethers.JsonRpcProvider(rpcUrl)
    provider.getSigner().then((s: any) => (signer = s))
  } else {
    //@ts-ignore
    provider = new ethers.BrowserProvider(window?.ethereum)
    provider.getSigner().then((s: any) => (signer = s))
  }

  const { walletProvider } = useAppKitProvider('eip155')
  if (walletProvider) {
    //@ts-ignore
    provider = new ethers.BrowserProvider(walletProvider)
    provider
      .getSigner()
      .then((s: any) => {
        signer = s
      })
      .catch((err: any) => {
        console.error('Error getting signer:', err)
      })
  } else {
    // console.error('Invalid provider:', walletProvider)
  }

  const stakeContractRead = new ethers.Contract(
    stakeAddress,
    stakeAbi,
    provider,
  )
  const erc20ContractRead = new ethers.Contract(
    erc20Address,
    erc20Abi,
    provider,
  )
  const stakeContract = new ethers.Contract(stakeAddress, stakeAbi, signer)

  const erc20Contract = new ethers.Contract(erc20Address, erc20Abi, signer)

  const { address } = useAppKitAccount()

  const getAllowance = async () => {
    const res: any = await erc20ContractRead.allowance(address, stakeAddress)
    // console.log(res)

    setAllowanceNum(Number(ethers.formatUnits(res, 'gwei')))
  }

  const getBalance = async (address: string) => {
    if (!address) return
    const res: any = await erc20ContractRead.balanceOf(address)
    const list: any = await stakeContractRead.getStakeData(address)
    console.log(res)


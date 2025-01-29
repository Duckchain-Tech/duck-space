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

    if (Number(res) === 10000000000000000) {
      setBalanceof(0)
    } else {
      setBalanceof(Number(ethers.formatUnits(res, 'gwei')))
    }
    const result = []
    let total = 0
    for (let i = 0; i < list.length; ) {
      const startTime = Number(list[i++]) * 1000
      const stakeAmount = Number(ethers.formatUnits(list[i++], 'gwei'))
      const stakeType = list[i++].toString()
      const isExit = Number(list[i++]) === 1
      const endTime = Number(list[i++]) * 1000
      const apr = Number(list[i++]) / 100
      const reward = Number(ethers.formatUnits(list[i++], 'gwei'))
      if (!isExit) {
        total = total + stakeAmount
      }
      result.push({
        ith: result.length,
        startTime,
        stakeAmount,
        stakeType,
        isExit,
        endTime,
        apr,
        reward,
      })
    }
    setStakeTotal(total)
    setStakeList(
      result
        .filter((item) => !item.isExit)
        .sort((a, b) => a.endTime - b.endTime),
    )
  }

  const claim = async (ith: number) => {
    if (!address) return
    try {
      const tx = await stakeContract.exit(ith)
      const receipt = await tx.wait()
      console.log('Transaction Receipt:', receipt)
      await getBalance(address)
    } catch (error) {
      console.error('Error during claim transaction:', error)
    }
  }

  const stake = async (stakeType: number, amount: number) => {
    if (!address) return
    try {
      const amountHax = ethers.parseUnits(amount.toString(), 'gwei')
      const tx = await stakeContract.stake(stakeType, amountHax)
      const receipt = await tx.wait()
      console.log('Transaction Receipt:', receipt)
      setShowDialog(false)
      await getBalance(address)
      await getAllowance()
    } catch (error) {
      console.error('Error during claim transaction:', error)
    }
  }

  const approve = async (amount: number) => {
    const amountHax = ethers.parseUnits(amount.toString(), 'gwei')
    try {
      const tx = await erc20Contract.approve(stakeAddress, amountHax)

      const receipt = await tx.wait()
      console.log('Transaction Receipt:', receipt)
      await getAllowance()
    } catch (error) {
      console.error('Error fetching value:', error)
    }
  }

  return {
    getAllowance,
    getBalance,
    claim,
    stake,
    approve,
  }
}

interface ClaimType {
  isStart: boolean
  totalReward: number
  claimableReward: number
  claimedReward: number
}

export function useCliffClaimContract() {
  const [reward, setReward] = useState<ClaimType>()
  const { walletProvider } = useAppKitProvider('eip155')
  const { switchNetwork } = useAppKitNetwork()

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
  }

  const { address } = useAppKitAccount()

  const getParameters = async (address: string) => {
    if (!address) return

    switchNetwork({
      id: 5545,
      caipNetworkId: 'eip155:5545',
      chainNamespace: 'eip155',
      name: 'Duck chain',
      nativeCurrency: {
        decimals: 18,
        name: 'TON',
        symbol: 'TON',
      },
      rpcUrls: {
        default: {
          http: ['https://rpc.duckchain.io'],
          webSocket: ['https://duckchain.io/'],
        },
      },
      blockExplorers: {
        default: { name: 'Explorer', url: 'https://scan.duckchain.io/' },
      },
      contracts: {},
    })

    const cliffClaim1Contract = new ethers.Contract(cliffClaim1, abi, provider)

    const list1: any[] = await cliffClaim1Contract.getParametersPrivate(address)

    if (list1) {
      setReward({
        isStart: !!list1[0],
        // totalReward: Number(ethers.formatUnits(list1[3], 'ether') ?? 0),
        // claimableReward: Number(ethers.formatUnits(list1[5], 'ether') ?? 0),
        // claimedReward: Number(ethers.formatUnits(list1[4], 'ether') ?? 0),
        totalReward: Number(ethers.formatUnits(list1[3], 'gwei') ?? 0),
        claimableReward: Number(ethers.formatUnits(list1[5], 'gwei') ?? 0),
        claimedReward: Number(ethers.formatUnits(list1[4], 'gwei') ?? 0),
      })
    } else {
      setReward({
        isStart: true,
        totalReward: 0,
        claimableReward: 0,
        claimedReward: 0,
      })
    }
  }

  const claim = async () => {
    if (!address) return
    switchNetwork({
      id: 5545,
      caipNetworkId: 'eip155:5545',
      chainNamespace: 'eip155',
      name: 'Duck chain',
      nativeCurrency: {
        decimals: 18,
        name: 'TON',
        symbol: 'TON',
      },
      rpcUrls: {
        default: {
          http: ['https://rpc.duckchain.io'],
          webSocket: ['https://duckchain.io/'],
        },
      },
      blockExplorers: {
        default: { name: 'Explorer', url: 'https://scan.duckchain.io/' },
      },
      contracts: {},
    })
    const cliffClaimContract = new ethers.Contract(cliffClaim1, abi, signer)
    try {
      const tx = await cliffClaimContract.claim()
      const receipt = await tx.wait()
      console.log('Transaction Receipt:', receipt)
      if (receipt.status === 1) {
        showSucc(`Successfully claimed ${reward?.claimableReward} $DUCK.`)
      } else {
        showError('Sorry, claim failed. Please retry.')
      }
      await getParameters(address)
    } catch (error) {
      showError('Sorry, claim failed. Please retry.')
      console.error('Error during claim transaction:', error)
    }
  }

  return {
    getParameters,
    claim,
    reward,
  }
}

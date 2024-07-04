import TonWeb from 'tonweb'
const BN = require('bn.js')
import { getHttpEndpoint } from '@orbs-network/ton-access'
import { TonClient, Address, toNano } from '@ton/ton'
import { beginCell } from '@ton/core'
import { Sender, SenderArguments } from '@ton/core'
import { useTonConnectUI, useTonAddress } from '@tonconnect/ui-react'

import { useStake } from '@/sections/stake/hooks'

import { useGetCode } from '@/sections/stake/hooks'
import { showError, showSucc } from '@/components/Popover/Message'

import { SampleJetton } from './SampleJetton'
import { JettonDefaultWallet } from './StakeJettonDefaultWallet'
import { StakeJettonContract } from './StakeJettonContract'
import { StakeJettonSubContract } from './StakeJettonSubContract'

const Jetton_CONTRACT = 'EQDWXjnVWheFemaAaFn-Cp4nDehvGllrXOZ8wqHm8sDEwn_c'
// const Jetton_CONTRACT = 'EQA4mrFdMDwWZ-T3wuOQrMoy9vHGuGc9LcpBwbTJz5Kar1ld'
const STAKE_CONTRACT = 'EQC6WmZHe_EGbH57P0NraieB3ckwRtoDuybcEk9DI3qc4EQQ'
// const STAKE_CONTRACT = 'EQATxQxOAafleVVbNKbp0BIkWMjMNyXaJ9_s49OFP4BKsRTB'

export async function getClient() {
  const endpoint = await getHttpEndpoint({ network: 'mainnet' })
  return new TonClient({ endpoint })
}
export function useTonConnect(): { sender: Sender; connected: boolean } {
  const [tonConnectUI] = useTonConnectUI()
  const tonAddress = useTonAddress()
  const { getJettonBalance } = useTon()
  const { setShowDialog } = useStake()
  return {
    sender: {
      send: async (args: SenderArguments) => {
        try {
          const res = await tonConnectUI.sendTransaction({
            messages: [
              {
                address: args.to.toString(),
                amount: args.value.toString(),
                payload: args.body?.toBoc().toString('base64'),
              },
            ],
            validUntil: Date.now() + 5 * 60 * 1000, // 5 minutes for user to approve
          })
          console.log('res', res)
          setShowDialog(false)
          if (res) {
            showSucc('Transaction Submitted')
            setTimeout(async () => {
              await getJettonBalance(tonAddress)
            }, 5000)
          }
        } catch (error) {
          console.log(error)
          showError('Transaction Failed')
        }
      },
    },
    connected: tonConnectUI.connected,
  }
}

export function useStaking() {
  const connect = useTonConnect()
  const tonAddress = useTonAddress()
  const { receiveAddress, stakeNum, apr } = useStake()

  const { trigger } = useGetCode()

  return async () => {
    try {
      const code = await trigger({
        tonAddress: tonAddress,
        evmAddress: receiveAddress,
      })
      if (!code) {
        return showError('Error')
      }
      const tonClient = await getClient()


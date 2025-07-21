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

      const owner = Address.parse(tonAddress)
      const jettonAddress = Address.parse(Jetton_CONTRACT)
      const jettonContract = SampleJetton.fromAddress(jettonAddress)
      const jetton = tonClient.open(jettonContract)

      const walletAddress = await jetton.getGetWalletAddress(owner)
      const senderWallet = tonClient.open(
        JettonDefaultWallet.fromAddress(walletAddress),
      )

      const stakeAddress = Address.parse(STAKE_CONTRACT)
      const stakeContract = StakeJettonContract.fromAddress(stakeAddress)

      await senderWallet.send(
        connect.sender,
        { value: toNano('0.5') },
        {
          $$type: 'TokenTransfer',
          query_id: BigInt(0),
          amount: toNano(stakeNum),
          sender: stakeContract.address,
          response_destination: owner,
          custom_payload: null,
          forward_ton_amount: toNano('0.2'),
          // @ts-ignore
          forward_payload: beginCell()
            .storeStringTail([code, apr, 2].join(','))
            .endCell(),
        },
      )
    } catch (error: any) {
      console.log(error)
    }
  }
}

export function useTon() {
  const { setDuckBalanceOf } = useStake()
  const getJettonBalance = async (
    userAddress: string,
    // jettonMinterAddress: string,
  ) => {
    try {
      const endpoint = await getHttpEndpoint() // get the decentralized RPC endpoint
      const tonweb = new TonWeb(new TonWeb.HttpProvider(endpoint))
      const { JettonWallet, JettonMinter } = TonWeb.token.jetton

      const walletAddress = new tonweb.Address(userAddress)

      // let balance = await tonweb.getBalance(walletAddress);

      // @ts-ignore
      const jettonMinter = new JettonMinter(tonweb.provider, {
        address: Jetton_CONTRACT,
      })
      const jetonWalletAddress =
        await jettonMinter.getJettonWalletAddress(walletAddress)

      const senderJettonWallet = new JettonWallet(tonweb.provider, {
        address: jetonWalletAddress,
      })

      let duckBalance = (await senderJettonWallet.getData()).balance

      const duckBalance1 = new BN(duckBalance).div(new BN('1000000000'))

      if (duckBalance1) {
        setDuckBalanceOf(duckBalance1.toString() ?? 0)
      }
    } catch (error) {
      setDuckBalanceOf(0)
      console.log(error)
      // throw error
    }
  }
  return { getJettonBalance }
}

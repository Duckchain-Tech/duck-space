// 文档：https://docs.unisat.io/dev/unisat-developer-service

import { ResponseData } from './request'

const BASE_URL = 'https://open-api.unisat.io'

export function unisatReq<T extends ResponseData>(
  input: string,
  init?: RequestInit | undefined,
): Promise<T> {
  console.log('----unisat-request', input, init)

  input = BASE_URL + input

  init = { ...init }
  init.headers = {
    accept: 'application/json',
    Authorization:
      'Bearer 3ab87159f6317f049098de73a0ae28f770c3314a40e947616ef638da28676779',
    ...init.headers,
  }
  return fetch(input, init).then((response) => response.json())
}

interface Inscription {
  confirmations: number
  data: {
    amt: string
    decimal: string
    lim: string
    max: string
    minted: string
    op: string
    tick: string
    to: string
  }
  inscriptionId: string
  inscriptionNumber: number
}

interface TickerInfo {
  ticker: string
  overallBalance: string
  availableBalance: string
  availableBalanceSafe: string
  availableBalanceUnSafe: string
  transferableBalance: string
  historyCount: number
  historyInscriptions: Inscription[]
  transferableCount: number
  transferableInscriptions: Inscription[]
}

export interface TickerInfoResponse extends ResponseData {
  data: TickerInfo
}

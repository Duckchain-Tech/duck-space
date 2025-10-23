// 文档：https://mempool.space/zh/docs/api/rest

import { ResponseData } from './request'

const BASE_URL = 'https://mempool.space/api'

export function mempoolReq<T extends ResponseData>(
  input: string,
  init?: RequestInit | undefined,
): Promise<T> {
  console.log('----mempool-request', input, init)

  input = BASE_URL + input

  init = { ...init }
  init.headers = {
    accept: 'application/json',
    ...init.headers,
  }
  return fetch(input, init).then((response) => response.json())
}

export interface RecommendedFeeResponse extends ResponseData {
  fastestFee: number
  halfHourFee: number
  hourFee: number
  economyFee: number
  minimumFee: number
}

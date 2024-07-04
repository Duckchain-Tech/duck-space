import { isString } from 'lodash'

let _token: string
const EXPIRE_TIME = 4 * 60 * 60 * 1000
const BASE_URL = process.env.NEXT_PUBLIC_API

export interface ResponseData<T = any> {
  code: number
  data: T
  msg: string
}

export function request<T extends ResponseData>(
  input: RequestInfo | URL,
  init?: RequestInit | undefined,
): Promise<T> {
  console.log('----request', input, init)

  if (isString(input) && input.indexOf('http') !== 0) {
    input = BASE_URL + input
  }

  init = { ...init }
  init.headers = { FTOKEN: _token || '', ...init.headers }
  return fetch(input, init).then((response) => response.json())
}

export function setToken(token?: string, address?: string) {
  _token = token || ''
  _token && localStorage
    ? localStorage.setItem(
        'TOKEN',
        `${_token}###${Date.now()}###${address || ''}`,
      )
    : localStorage.removeItem('TOKEN')
}

export function getToken(address?: string) {
  const tokens = (
    (typeof localStorage !== 'undefined' && localStorage.getItem('TOKEN')) ||
    ''
  ).split('###')
  const now = Date.now()
  const time = Number(tokens[1]) || now
  const _address = tokens[2] || ''
  if (address && address !== _address) {
    // 有传入钱包地址时，需检查钱包地址是否变更，变更了的话重置 token 值
    _token = ''
  } else if (_token === undefined && now - time < EXPIRE_TIME) {
    // token 为 undefined 时表示未设置，重新从 localStorage 读取值
    _token = tokens[0] || ''
  }
  return _token
}

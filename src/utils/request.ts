import { toast } from '@/components/Modal/toast'

interface ResponseType<T = any> {
  code: number | string
  data: T
  message: string
}

type HandleErrorMessage = (response: ResponseType) => any
type HandleCatchMessage = (error: Error) => any

// export const authorization: {
//   value: string | null;
//   getAuthorization: () => string;
//   setAuthorization: (value: string) => void;
// } = {
//   value: null,
//   getAuthorization() {
//     if (this.value === null) {
//       this.value = Telegram.WebApp.initData;
//     }

//     return this.value;
//   },
//   setAuthorization(value) {
//     this.value = value;
//   },
// };

export interface OptionsType extends Omit<RequestInit, 'body'> {
  auth?: boolean
  trim?: boolean
  body?: Record<string, any>
  rawJson?: Record<string, any>
  formData?: Record<string, any>
  formUrlencoded?: Record<string, any>
  handleErrorMessage?: HandleErrorMessage
  handleCatchMessage?: HandleCatchMessage
}

export function isValid<T extends any>(val: T): boolean {
  if (Array.isArray(val)) return val.length > 0

  return (
    val !== '' &&
    val !== null &&
    val !== undefined &&
    JSON.stringify(val) !== '{}'
  )
}

export const trimParams = (
  arg: Record<string, any> = {},
  callback?: (value: [string, any]) => void,
) => {
  const params: Record<string, any> = {}

  Object.entries(arg).forEach(([key, value]) => {
    if (value !== undefined && value !== '') {
      params[key] = value
      callback?.([key, value])
    }
  })

  return params
}

export const encodeParams = (arg: Record<string, any> = {}, trim?: boolean) => {
  const params: string[] = []

  trimParams(arg, ([key, value]: [string, any]) => {
    params.push(`${encodeURIComponent(key)}=${encodeURIComponent(value)}`)
  })


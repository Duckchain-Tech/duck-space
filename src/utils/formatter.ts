export function formatAddress(address: string) {
  return address
    ? `${address.substring(0, 6)}...${address.substring(address.length - 6)}`
    : ''
}
export function formatAddress1(address: string) {
  return address
    ? `${address.substring(0, 6)}...${address.substring(address.length - 4)}`
    : ''
}

export function formatDigits(number: string | number) {
  return Number(number).toLocaleString('en')
}

export function formatTime(timestamp?: number) {
  if (!timestamp) return '-'

  return (
    new Date(timestamp)
      .toLocaleString(undefined, {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        timeZone: 'Asia/Shanghai',
      })
      .replaceAll('/', '-') + ' (UTC+8)'
  )
}

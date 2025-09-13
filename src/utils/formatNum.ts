export function formatNumber(num: number, isNeglect?: boolean) {
  if (isNaN(num)) {
    return '0'
  }
  const [integerPart, decimalPart] = num.toString().split('.')

  const formattedInteger = Number(integerPart)
    .toFixed(0)
    .replace(/\B(?=(\d{3})+(?!\d))/g, ',')

  if (decimalPart && !isNeglect) {
    return `${formattedInteger}.${decimalPart}`
  }
  return formattedInteger
}
export function getRandomNumber(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}
export function formatFixed(num: number) {
  if (!Number.isFinite(num)) return 0
  if (num >= 1) {
    return Number(num.toFixed(2))
  } else {
    return Number(num.toFixed(4))
  }
}
export function formatNumberStr(number: number) {
  if (number <= 0) return 0
  if (number >= 1000000) {
    return (number / 1000000).toFixed(2) + 'M'
  } else if (number >= 1000) {
    return (number / 1000).toFixed(2) + 'K'
  } else {
    return number.toString()
  }
}

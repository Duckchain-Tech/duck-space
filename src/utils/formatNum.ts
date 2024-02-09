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

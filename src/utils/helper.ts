export function wait(
  verify: () => Promise<boolean>,
  max: number,
  interval = 1000,
): Promise<void> {
  let counter = 0
  return new Promise((resolve) => {
    const repeat = async () => {
      const isOk = await verify()
      if (isOk || counter >= max) {
        resolve()
      } else {
        counter++
        setTimeout(() => repeat(), interval)
      }
    }
    repeat()
  })
}

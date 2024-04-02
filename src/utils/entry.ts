interface AnimationOptions {
  wrapElem: Element | null
  animateClassName: string
}

let observers: IntersectionObserver[] = []

export function watch({ wrapElem, animateClassName }: AnimationOptions) {
  if (!wrapElem || !animateClassName) return

  observers = []

  const elements = wrapElem.querySelectorAll(`.${animateClassName}`)
  elements.forEach((elem) => {
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (entry.isIntersecting) {
          elem.classList.remove(animateClassName)
          observer.disconnect()
        }
      },
      {
        threshold: 0.4,
      },
    )
    observer.observe(elem)
    observers.push(observer)
  })
}

export function clear() {
  observers.forEach((observer) => {
    observer.disconnect()
  })
  observers = []
}

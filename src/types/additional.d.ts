/**
 * 额外的全局类型声明
 */

/**
 * .mp4 文件支持
 */
declare module '*.mp4' {
  export default string
}

/**
 * 合并两个类型，并且 N 的声明覆盖 M 的同名声明
 */
type Merge<M, N> = Omit<M, Extract<keyof M, keyof N>> & N

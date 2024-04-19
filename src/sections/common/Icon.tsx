import { twMerge } from 'tailwind-merge'
import Image, { StaticImageData } from 'next/image'

export function Icon({
  label,
  icon,
  className,
  iconClass,
  onClick,
}: {
  label: React.ReactNode
  icon: StaticImageData
  className: string
  iconClass: string
  onClick?: () => void
}) {
  return (
    <div
      className={twMerge('flex items-center justify-start gap-1', className)}
      onClick={onClick}
    >
      <Image
        src={icon}
        alt=""
        className={twMerge('cursor-pointer select-none', iconClass)}
      />
      <div className="text-nowrap">{label}</div>
    </div>
  )
}
export function ColumnText({
  text,
  textClassName,
  label,
  icon,
  className,
  iconClass,
  onClick,
}: {
  text: React.ReactNode
  textClassName?: string
  label: React.ReactNode
  icon: StaticImageData
  className: string
  iconClass: string
  onClick?: () => void
}) {
  return (
    <div className="flex items-center justify-between">
      <div className={twMerge('text-sm', textClassName)}>{text}</div>
      <Icon
        label={label}
        icon={icon}
        iconClass={iconClass}
        className={className}
        onClick={onClick}
      />
    </div>
  )
}

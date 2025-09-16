import { cn } from "../lib/utils"

interface IValueDisplay {
  title: string
  value: string
  className?: string
  isSum?: boolean
}

export default function ValueDisplay({ title, value, className, isSum }: IValueDisplay) {
  return (
    <div className={cn("flex items-center justify-between", className)}>
      <div className="text-gray-900 font-light">{title}</div>
      <div
        className={cn("text-sm font-medium text-teal-500", {
          "!text-base text-teal-600 font-bold": isSum,
        })}
      >
        {value}
      </div>
    </div>
  )
}

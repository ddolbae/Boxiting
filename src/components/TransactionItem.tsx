import type { LucideIcon } from 'lucide-react'

interface TransactionItemProps {
  icon: LucideIcon
  iconBgColor: string
  iconColor: string
  name: string
  detail: string
  amount: string
  isIncome?: boolean
}

export function TransactionItem({
  icon: Icon,
  iconBgColor,
  iconColor,
  name,
  detail,
  amount,
  isIncome = false,
}: TransactionItemProps) {
  return (
    <div className="flex items-center gap-3 p-4">
      <div
        className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
        style={{ backgroundColor: iconBgColor }}
      >
        <Icon size={18} style={{ color: iconColor }} />
      </div>
      <div className="flex-1 min-w-0 flex flex-col gap-0.5">
        <span className="text-[15px] font-semibold text-text-primary truncate">
          {name}
        </span>
        <span className="text-[13px] text-text-tertiary">{detail}</span>
      </div>
      <span
        className={`text-[15px] font-semibold shrink-0 ${
          isIncome ? 'text-accent-green' : 'text-accent-coral'
        }`}
      >
        {amount}
      </span>
    </div>
  )
}

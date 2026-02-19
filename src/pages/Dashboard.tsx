import {
  Bell,
  TrendingUp,
  TrendingDown,
  Utensils,
  Bus,
  ShoppingBag,
  House,
  Coffee,
  TrainFront,
  Banknote,
} from 'lucide-react'
import { TabBar } from '../components/TabBar'
import { TransactionItem } from '../components/TransactionItem'

export function Dashboard() {
  return (
    <div className="flex flex-col min-h-screen bg-bg-page">
      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
        {/* Header */}
        <div className="flex items-center justify-between pt-2">
          <div className="flex flex-col gap-1">
            <h1 className="font-display text-[28px] font-bold text-text-primary">
              2월 가계부
            </h1>
            <span className="text-sm text-text-secondary">2026년 2월</span>
          </div>
          <button className="w-11 h-11 rounded-full bg-bg-card flex items-center justify-center">
            <Bell size={20} className="text-text-primary" />
          </button>
        </div>

        {/* Balance Card */}
        <div className="flex flex-col items-center gap-2 bg-accent-coral rounded-[20px] p-6">
          <span className="text-sm font-medium text-white/80">이번 달 잔액</span>
          <span className="font-display text-4xl font-extrabold text-white">
            1,247,500원
          </span>
          <span className="text-[13px] font-medium text-white/70">
            지난달 대비 +125,000원
          </span>
        </div>

        {/* Income / Expense Metrics */}
        <div className="flex gap-3">
          {/* Income */}
          <div className="flex-1 flex flex-col gap-2 bg-bg-card rounded-[20px] p-5">
            <span className="text-[13px] font-medium text-text-tertiary">수입</span>
            <span className="font-display text-[22px] font-bold text-text-primary">
              3,200,000원
            </span>
            <div className="flex items-center gap-1 bg-badge-green-bg rounded-xl px-2.5 py-1.5 w-fit">
              <TrendingUp size={12} className="text-accent-green" />
              <span className="text-[11px] font-semibold text-accent-green">
                +12%
              </span>
            </div>
          </div>
          {/* Expense */}
          <div className="flex-1 flex flex-col gap-2 bg-bg-card rounded-[20px] p-5">
            <span className="text-[13px] font-medium text-text-tertiary">지출</span>
            <span className="font-display text-[22px] font-bold text-text-primary">
              1,952,500원
            </span>
            <div className="flex items-center gap-1 bg-badge-red-bg rounded-xl px-2.5 py-1.5 w-fit">
              <TrendingDown size={12} className="text-accent-coral" />
              <span className="text-[11px] font-semibold text-accent-coral">
                -8%
              </span>
            </div>
          </div>
        </div>

        {/* Category Section */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-text-primary">
              카테고리별 지출
            </h2>
            <button className="text-[13px] font-medium text-accent-coral">
              전체보기
            </button>
          </div>
          <div className="flex gap-3">
            {[
              { icon: Utensils, name: '식비', amount: '582,000', bg: '#FEF2F2', color: '#FF6B6B' },
              { icon: Bus, name: '교통', amount: '245,000', bg: '#F0F5FF', color: '#6366F1' },
              { icon: ShoppingBag, name: '쇼핑', amount: '389,000', bg: '#FFFBEB', color: '#FCD34D' },
              { icon: House, name: '주거', amount: '736,500', bg: '#F0FDF4', color: '#22C55E' },
            ].map((cat) => (
              <div
                key={cat.name}
                className="flex-1 flex flex-col items-center gap-2.5 bg-bg-card rounded-2xl p-4"
              >
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: cat.bg }}
                >
                  <cat.icon size={18} style={{ color: cat.color }} />
                </div>
                <span className="text-xs font-semibold text-text-primary">
                  {cat.name}
                </span>
                <span className="text-[11px] font-medium text-text-tertiary">
                  {cat.amount}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-text-primary">
              최근 거래
            </h2>
            <button className="text-[13px] font-medium text-accent-coral">
              전체보기
            </button>
          </div>
          <div className="bg-bg-card rounded-2xl divide-y divide-border-subtle">
            <TransactionItem
              icon={Coffee}
              iconBgColor="#FEF2F2"
              iconColor="#FF6B6B"
              name="스타벅스"
              detail="오늘 · 식비"
              amount="-5,500원"
            />
            <TransactionItem
              icon={TrainFront}
              iconBgColor="#F0F5FF"
              iconColor="#6366F1"
              name="지하철 충전"
              detail="어제 · 교통"
              amount="-50,000원"
            />
            <TransactionItem
              icon={Banknote}
              iconBgColor="#F0FDF4"
              iconColor="#22C55E"
              name="급여"
              detail="2월 15일 · 수입"
              amount="+3,200,000원"
              isIncome
            />
          </div>
        </div>
      </div>

      {/* Tab Bar */}
      <TabBar />
    </div>
  )
}

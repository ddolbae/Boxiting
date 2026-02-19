import {
  SlidersHorizontal,
  Search,
  Coffee,
  Utensils,
  ShoppingBag,
  Banknote,
  TrainFront,
} from 'lucide-react'
import { useState } from 'react'
import { TabBar } from '../components/TabBar'
import { TransactionItem } from '../components/TransactionItem'

const segments = ['전체', '수입', '지출'] as const

export function TransactionList() {
  const [activeSegment, setActiveSegment] = useState<string>('전체')

  return (
    <div className="flex flex-col min-h-screen bg-bg-page">
      <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
        {/* Header */}
        <div className="flex items-center justify-between pt-2">
          <h1 className="font-display text-[28px] font-bold text-text-primary">
            거래 내역
          </h1>
          <button className="w-11 h-11 rounded-full bg-bg-card flex items-center justify-center">
            <SlidersHorizontal size={20} className="text-text-primary" />
          </button>
        </div>

        {/* Search Bar */}
        <div className="flex items-center gap-3 h-12 px-4 bg-bg-card rounded-3xl">
          <Search size={18} className="text-text-tertiary" />
          <span className="text-[15px] text-text-tertiary">거래 검색...</span>
        </div>

        {/* Segment Control */}
        <div className="flex h-11 p-1 bg-bg-card rounded-[22px]">
          {segments.map((seg) => (
            <button
              key={seg}
              onClick={() => setActiveSegment(seg)}
              className={`flex-1 flex items-center justify-center rounded-[18px] text-[13px] transition-colors ${
                activeSegment === seg
                  ? 'bg-white font-semibold text-text-primary shadow-sm'
                  : 'font-medium text-text-tertiary'
              }`}
            >
              {seg}
            </button>
          ))}
        </div>

        {/* Today Group */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-text-secondary">
              오늘 · 2월 18일
            </span>
            <span className="text-sm font-semibold text-accent-coral">
              -55,500원
            </span>
          </div>
          <div className="bg-bg-card rounded-2xl divide-y divide-border-subtle">
            <TransactionItem
              icon={Coffee}
              iconBgColor="#FEF2F2"
              iconColor="#FF6B6B"
              name="스타벅스"
              detail="10:30 AM · 신용카드"
              amount="-5,500원"
            />
            <TransactionItem
              icon={Utensils}
              iconBgColor="#FEF2F2"
              iconColor="#FF6B6B"
              name="김밥천국"
              detail="12:15 PM · 현금"
              amount="-8,000원"
            />
            <TransactionItem
              icon={ShoppingBag}
              iconBgColor="#FFFBEB"
              iconColor="#FCD34D"
              name="다이소"
              detail="3:40 PM · 체크카드"
              amount="-42,000원"
            />
          </div>
        </div>

        {/* Yesterday Group */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <span className="text-sm font-semibold text-text-secondary">
              어제 · 2월 17일
            </span>
            <span className="text-sm font-semibold text-accent-green">
              +3,150,000원
            </span>
          </div>
          <div className="bg-bg-card rounded-2xl divide-y divide-border-subtle">
            <TransactionItem
              icon={Banknote}
              iconBgColor="#F0FDF4"
              iconColor="#22C55E"
              name="급여"
              detail="9:00 AM · 계좌이체"
              amount="+3,200,000원"
              isIncome
            />
            <TransactionItem
              icon={TrainFront}
              iconBgColor="#F0F5FF"
              iconColor="#6366F1"
              name="지하철 충전"
              detail="8:20 AM · 체크카드"
              amount="-50,000원"
            />
          </div>
        </div>
      </div>

      <TabBar />
    </div>
  )
}

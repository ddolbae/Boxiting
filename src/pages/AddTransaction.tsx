import {
  X,
  Utensils,
  Calendar,
  CreditCard,
  ChevronRight,
} from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const types = ['지출', '수입', '이체'] as const

export function AddTransaction() {
  const navigate = useNavigate()
  const [activeType, setActiveType] = useState<string>('지출')

  return (
    <div className="flex flex-col min-h-screen bg-bg-page">
      {/* Header */}
      <div className="flex items-center justify-between h-14 px-6">
        <button
          onClick={() => navigate(-1)}
          className="w-10 h-10 rounded-full flex items-center justify-center"
        >
          <X size={22} className="text-text-primary" />
        </button>
        <span className="font-display text-lg font-bold text-text-primary">
          거래 추가
        </span>
        <div className="w-10 h-10" />
      </div>

      {/* Form Content */}
      <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
        {/* Type Segment */}
        <div className="flex h-12 p-1 bg-bg-card rounded-3xl">
          {types.map((type) => (
            <button
              key={type}
              onClick={() => setActiveType(type)}
              className={`flex-1 flex items-center justify-center rounded-[20px] text-sm transition-colors ${
                activeType === type
                  ? 'bg-accent-coral font-semibold text-white'
                  : 'font-medium text-text-tertiary'
              }`}
            >
              {type}
            </button>
          ))}
        </div>

        {/* Amount Input */}
        <div className="flex flex-col items-center gap-2 py-4">
          <span className="text-sm font-medium text-text-secondary">
            얼마를 사용했나요?
          </span>
          <span className="font-display text-5xl font-extrabold text-text-primary">
            ₩ 0
          </span>
          <div className="w-[200px] h-0.5 rounded-full bg-accent-coral" />
        </div>

        {/* Form Fields */}
        <div className="flex flex-col gap-4">
          {/* Category */}
          <div className="flex flex-col gap-2">
            <label className="text-[13px] font-semibold text-text-secondary">
              카테고리
            </label>
            <button className="flex items-center justify-between h-12 px-4 bg-bg-card rounded-2xl">
              <div className="flex items-center gap-2.5">
                <Utensils size={18} className="text-accent-coral" />
                <span className="text-[15px] text-text-primary">식비</span>
              </div>
              <ChevronRight size={18} className="text-text-tertiary" />
            </button>
          </div>

          {/* Date */}
          <div className="flex flex-col gap-2">
            <label className="text-[13px] font-semibold text-text-secondary">
              날짜
            </label>
            <button className="flex items-center justify-between h-12 px-4 bg-bg-card rounded-2xl">
              <div className="flex items-center gap-2.5">
                <Calendar size={18} className="text-accent-indigo" />
                <span className="text-[15px] text-text-primary">
                  2026년 2월 18일
                </span>
              </div>
              <ChevronRight size={18} className="text-text-tertiary" />
            </button>
          </div>

          {/* Payment Method */}
          <div className="flex flex-col gap-2">
            <label className="text-[13px] font-semibold text-text-secondary">
              결제 수단
            </label>
            <button className="flex items-center justify-between h-12 px-4 bg-bg-card rounded-2xl">
              <div className="flex items-center gap-2.5">
                <CreditCard size={18} className="text-accent-green" />
                <span className="text-[15px] text-text-primary">신용카드</span>
              </div>
              <ChevronRight size={18} className="text-text-tertiary" />
            </button>
          </div>

          {/* Memo */}
          <div className="flex flex-col gap-2">
            <label className="text-[13px] font-semibold text-text-secondary">
              메모
            </label>
            <div className="bg-bg-card rounded-2xl p-4 h-20">
              <span className="text-[15px] text-text-tertiary">
                메모를 입력하세요...
              </span>
            </div>
          </div>
        </div>

        {/* Save Button */}
        <button className="flex items-center justify-center h-14 bg-accent-coral rounded-[28px] mt-2">
          <span className="text-base font-bold text-white">저장하기</span>
        </button>
      </div>
    </div>
  )
}

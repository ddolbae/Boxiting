import { House, List, Plus, BarChart3, Settings } from 'lucide-react'
import { useNavigate, useLocation } from 'react-router-dom'

const tabs = [
  { icon: House, label: '홈', path: '/' },
  { icon: List, label: '거래', path: '/transactions' },
  { icon: Plus, label: '추가', path: '/add', isCenter: true },
  { icon: BarChart3, label: '통계', path: '/stats' },
  { icon: Settings, label: '설정', path: '/settings' },
]

export function TabBar() {
  const navigate = useNavigate()
  const location = useLocation()

  return (
    <div className="flex items-center justify-between px-8 pt-3 pb-6 border-t border-border-subtle bg-bg-page">
      {tabs.map((tab) => {
        const isActive = location.pathname === tab.path
        if (tab.isCenter) {
          return (
            <button
              key={tab.path}
              onClick={() => navigate(tab.path)}
              className="flex-1 flex flex-col items-center gap-1"
            >
              <div className="w-12 h-12 rounded-full bg-accent-coral flex items-center justify-center">
                <Plus size={24} className="text-white" />
              </div>
            </button>
          )
        }
        return (
          <button
            key={tab.path}
            onClick={() => navigate(tab.path)}
            className="flex-1 flex flex-col items-center gap-1"
          >
            <tab.icon
              size={22}
              className={isActive ? 'text-accent-coral' : 'text-text-disabled'}
            />
            <span
              className={`text-[10px] ${
                isActive
                  ? 'font-semibold text-accent-coral'
                  : 'font-medium text-text-disabled'
              }`}
            >
              {tab.label}
            </span>
          </button>
        )
      })}
    </div>
  )
}

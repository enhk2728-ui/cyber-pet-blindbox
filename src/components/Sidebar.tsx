import { useLocation, useNavigate } from 'react-router-dom'

const ITEMS = [
  { icon: '👤', title: '账户', path: '/' },
  { icon: '💬', title: '聊天', path: '/' },
  { icon: '✓', title: '任务', path: '/' },
  { icon: '▣', title: 'MCP', path: '/' },
  { icon: 'SQL', title: 'SQL', path: '/' },
  { icon: '🐾', title: '宠物', path: '/pet' },
  { icon: '⚙', title: '设置', path: '/' },
  { icon: '?', title: '帮助', path: '/' },
]

export function Sidebar() {
  const navigate = useNavigate()
  const location = useLocation()

  return (
    <aside className="hidden w-16 flex-col items-center gap-4 border-r border-gray-200 bg-white py-6 md:flex">
      {ITEMS.map((item) => {
        const active = item.title === '宠物' && (location.pathname === '/' || location.pathname.startsWith('/pet'))
        return (
          <button
            key={item.title}
            onClick={() => navigate(item.path)}
            className={`flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl text-sm font-semibold transition-colors ${
              active ? 'bg-blue-50 text-blue-600' : 'text-gray-400 hover:bg-gray-100'
            }`}
            title={item.title}
          >
            {item.icon}
          </button>
        )
      })}
    </aside>
  )
}

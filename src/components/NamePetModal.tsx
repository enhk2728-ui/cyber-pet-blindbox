import { useState } from 'react'

function nameLengthValid(name: string): boolean {
  let weight = 0
  for (const ch of name) {
    const code = ch.codePointAt(0) ?? 0
    weight += code >= 0x4e00 && code <= 0x9fff ? 2 : code > 127 ? 2 : 1
  }
  return weight <= 24
}

interface NamePetModalProps {
  currentName: string | undefined
  onSave: (name: string) => void
  onClose: () => void
}

export function NamePetModal({ currentName, onSave, onClose }: NamePetModalProps) {
  const [name, setName] = useState(currentName ?? '')
  const [error, setError] = useState('')

  const handleSave = () => {
    const trimmed = name.trim()
    if (!trimmed) {
      setError('名字不能为空')
      return
    }
    if (!nameLengthValid(trimmed)) {
      setError('名字过长，请缩短到 12 个中文字符或 24 个英文字符以内')
      return
    }
    onSave(trimmed)
  }

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/40 px-4 backdrop-blur-sm">
      <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl">
        <h2 className="mb-4 text-lg font-bold text-gray-900">{currentName ? '修改名字' : '给宠物起个名字'}</h2>
        <input
          type="text"
          value={name}
          onChange={(event) => {
            setName(event.target.value)
            setError('')
          }}
          placeholder="请输入名字"
          className="mb-1 w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100"
          autoFocus
        />
        {error && <p className="mb-2 text-xs text-red-500">{error}</p>}
        <div className="mt-4 flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 cursor-pointer rounded-xl border border-gray-200 py-2.5 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-50"
          >
            取消
          </button>
          <button
            onClick={handleSave}
            className="flex-1 cursor-pointer rounded-xl bg-blue-600 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700"
          >
            确认
          </button>
        </div>
      </div>
    </div>
  )
}

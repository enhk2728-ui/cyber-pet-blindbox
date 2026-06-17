import { useCallback, useEffect, useState, type ReactNode } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ActionGrid } from '../components/ActionGrid'
import { AffinityCard } from '../components/AffinityCard'
import { NamePetModal } from '../components/NamePetModal'
import { PetAvatar } from '../components/PetAvatar'
import { PetHeader } from '../components/PetHeader'
import { ToastContainer } from '../components/Toast'
import { UnlockPanel } from '../components/UnlockPanel'
import { MOODS } from '../data/moods'
import { usePetStore } from '../hooks/usePetStore'
import { useToast } from '../hooks/useToast'
import type { ColorTheme } from '../types/pet'
import { formatDate } from '../utils/time'

const COLOR_THEMES: { key: ColorTheme; label: string; preview: string }[] = [
  { key: 'green_gold', label: '翠绿金', preview: 'bg-gradient-to-r from-green-400 to-yellow-500' },
  { key: 'blue_cyber', label: '赛博蓝', preview: 'bg-gradient-to-r from-blue-400 to-cyan-400' },
  { key: 'purple_neon', label: '霓虹紫', preview: 'bg-gradient-to-r from-purple-400 to-pink-400' },
  { key: 'orange_fire', label: '烈焰橙', preview: 'bg-gradient-to-r from-orange-400 to-red-400' },
]

const OUTFITS = ['默认', '机甲装', '星空斗篷', '樱花和服', '暗夜战甲']

type Panel = 'outfit' | 'color' | 'attributes' | null

function getMoodLabel(mood: string): string {
  return MOODS.find((item) => item.key === mood)?.label ?? '平静'
}

export function PetDetailPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { state, getActivePet, getPetById, petPet, setName, setColorTheme, setOutfit } = usePetStore()
  const { toasts, show } = useToast()

  const pet = id ? getPetById(id) : getActivePet()
  const [showNameModal, setShowNameModal] = useState(false)
  const [panel, setPanel] = useState<Panel>(null)
  const [animating, setAnimating] = useState(false)

  const petId = pet?.id ?? ''

  useEffect(() => {
    if (pet) return

    if (state.activePetId) {
      navigate(`/pet/${state.activePetId}`, { replace: true })
    } else {
      navigate('/', { replace: true })
    }
  }, [navigate, pet, state.activePetId])

  const handlePet = useCallback(() => {
    if (!petId || animating) return

    setAnimating(true)
    petPet(petId)
    show('宠物很开心，亲密度 +1')
    window.setTimeout(() => setAnimating(false), 500)
  }, [animating, petId, petPet, show])

  const handleNameSave = useCallback(
    (name: string) => {
      if (!petId) return

      setName(petId, name)
      setShowNameModal(false)
      show('名字已保存')
    },
    [petId, setName, show],
  )

  const handleOutfitOpen = useCallback(() => {
    if (!pet) return

    if (pet.affinity < 50) {
      show('换装功能将在亲密度达到 50 后解锁')
      return
    }
    setPanel('outfit')
  }, [pet, show])

  const handleOutfitSelect = useCallback(
    (outfit: string) => {
      if (!petId) return

      setOutfit(petId, outfit)
      setPanel(null)
      show(`已换上${outfit}`)
    },
    [petId, setOutfit, show],
  )

  const handleColorSelect = useCallback(
    (theme: ColorTheme) => {
      if (!petId) return

      setColorTheme(petId, theme)
      setPanel(null)
      show('配色已保存')
    },
    [petId, setColorTheme, show],
  )

  if (!pet) return null

  const displayName = pet.customName ?? pet.baseName

  return (
    <div>
      <ToastContainer toasts={toasts} />

      <button
        onClick={() => navigate('/')}
        className="mb-4 flex cursor-pointer items-center gap-2 text-sm text-gray-500 transition-colors hover:text-gray-700"
      >
        <span>←</span>
        <span>返回</span>
        <span className="text-gray-300">盲盒宠物</span>
      </button>

      <section className="rounded-3xl border border-black/5 bg-white/85 p-6 shadow-[0_12px_40px_rgba(0,0,0,0.04)] backdrop-blur md:p-8">
        <PetHeader displayName={displayName} rarity={pet.rarity} onOpenAttributes={() => setPanel('attributes')} />
        <PetAvatar emoji={pet.emoji} mood={pet.mood} animate={animating} />

        <p className="mb-4 text-center text-sm text-gray-500">心情：{getMoodLabel(pet.mood)}</p>

        <div className="mb-5 flex justify-center">
          <button
            onClick={() => setShowNameModal(true)}
            className="h-[52px] min-w-[220px] cursor-pointer rounded-2xl bg-[#5d8fd6] px-6 text-lg font-semibold text-white transition-colors hover:bg-[#4f7fc4]"
          >
            {pet.customName ? '修改名字' : '给宠物起个名字'}
          </button>
        </div>

        <AffinityCard affinity={pet.affinity} maxAffinity={pet.maxAffinity} />
        <ActionGrid affinity={pet.affinity} onPet={handlePet} onOutfit={handleOutfitOpen} onColor={() => setPanel('color')} onAttributes={() => setPanel('attributes')} />
        <UnlockPanel affinity={pet.affinity} />
      </section>

      {showNameModal && <NamePetModal currentName={pet.customName} onSave={handleNameSave} onClose={() => setShowNameModal(false)} />}

      {panel === 'outfit' && (
        <PanelFrame title="选择装扮" onClose={() => setPanel(null)}>
          <div className="mb-4 space-y-2">
            {OUTFITS.map((outfit) => (
              <button
                key={outfit}
                onClick={() => handleOutfitSelect(outfit)}
                className={`w-full cursor-pointer rounded-xl px-4 py-2.5 text-left text-sm transition-colors ${
                  pet.outfit === outfit ? 'bg-blue-50 font-medium text-blue-700' : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                {outfit}
              </button>
            ))}
          </div>
        </PanelFrame>
      )}

      {panel === 'color' && (
        <PanelFrame title="选择配色主题" onClose={() => setPanel(null)}>
          <div className="mb-4 space-y-2">
            {COLOR_THEMES.map((theme) => (
              <button
                key={theme.key}
                onClick={() => handleColorSelect(theme.key)}
                className={`flex w-full cursor-pointer items-center gap-3 rounded-xl px-4 py-2.5 text-sm transition-colors ${
                  pet.colorTheme === theme.key ? 'bg-blue-50 font-medium text-blue-700' : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <span className={`h-5 w-5 rounded-full ${theme.preview}`} />
                {theme.label}
              </button>
            ))}
          </div>
        </PanelFrame>
      )}

      {panel === 'attributes' && (
        <PanelFrame title="宠物属性" onClose={() => setPanel(null)}>
          <div className="mb-4 space-y-2 text-sm text-gray-700">
            <AttributeRow label="名称" value={displayName} />
            <AttributeRow label="稀有度" value={pet.rarity} />
            <AttributeRow label="心情" value={getMoodLabel(pet.mood)} />
            <AttributeRow label="亲密度" value={`${pet.affinity} / ${pet.maxAffinity}`} />
            <AttributeRow label="获得时间" value={pet.obtainedAt ? formatDate(pet.obtainedAt) : '-'} />
            <AttributeRow label="宠物编号" value={pet.id} small />
          </div>
        </PanelFrame>
      )}
    </div>
  )
}

interface PanelFrameProps {
  title: string
  children: ReactNode
  onClose: () => void
}

function PanelFrame({ title, children, onClose }: PanelFrameProps) {
  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/40 px-4 backdrop-blur-sm">
      <div className="w-full max-w-xs rounded-2xl bg-white p-6 shadow-xl">
        <h3 className="mb-4 text-base font-bold text-gray-900">{title}</h3>
        {children}
        <button
          onClick={onClose}
          className="w-full cursor-pointer rounded-xl border border-gray-200 py-2.5 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-50"
        >
          关闭
        </button>
      </div>
    </div>
  )
}

interface AttributeRowProps {
  label: string
  value: string
  small?: boolean
}

function AttributeRow({ label, value, small }: AttributeRowProps) {
  return (
    <div className="flex justify-between gap-4 border-b border-gray-100 py-1.5 last:border-b-0">
      <span className="shrink-0 text-gray-500">{label}</span>
      <span className={`text-right font-medium ${small ? 'text-xs' : ''}`}>{value}</span>
    </div>
  )
}

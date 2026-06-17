import { useCallback, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { BlindBoxCard } from '../components/BlindBoxCard'
import { CountdownTimer } from '../components/CountdownTimer'
import { PetTagList } from '../components/PetTagList'
import { RarityProbabilityList } from '../components/RarityProbabilityList'
import { ToastContainer } from '../components/Toast'
import { useCountdown } from '../hooks/useCountdown'
import { usePetStore } from '../hooks/usePetStore'
import { useToast } from '../hooks/useToast'

export function BlindBoxPage() {
  const navigate = useNavigate()
  const { state, drawPet } = usePetStore()
  const { display, canDraw } = useCountdown(state.nextDrawAt)
  const { toasts, show } = useToast()
  const [isDrawing, setIsDrawing] = useState(false)
  const [animate, setAnimate] = useState(false)

  const hasPets = state.ownedPets.length > 0

  const handleDraw = useCallback(() => {
    if (!canDraw || isDrawing) return

    setIsDrawing(true)
    setAnimate(true)

    const delay = 800 + Math.random() * 400
    window.setTimeout(() => {
      const result = drawPet()
      setAnimate(false)
      setIsDrawing(false)

      if (result.isDuplicate) {
        show(`你再次遇到了${result.pet.baseName}，亲密度 +10`)
      }

      navigate(`/pet/${result.pet.id}`)
    }, delay)
  }, [canDraw, drawPet, isDrawing, navigate, show])

  const handleGoToPet = useCallback(() => {
    if (state.activePetId) {
      navigate(`/pet/${state.activePetId}`)
    } else if (state.ownedPets.length > 0) {
      navigate(`/pet/${state.ownedPets[0].id}`)
    } else {
      show('你还没有宠物，请先抽取')
    }
  }, [navigate, show, state.activePetId, state.ownedPets])

  return (
    <div>
      <ToastContainer toasts={toasts} />

      <header className="mb-6 text-center">
        <h1 className="mb-2 text-3xl font-extrabold tracking-normal text-[#333333]">赛博宠物盲盒</h1>
        <p className="text-base text-[#777777]">每天一次机会，抽取你的专属赛博伙伴</p>
      </header>

      <section className="rounded-3xl border border-black/5 bg-white/85 p-8 shadow-[0_12px_40px_rgba(0,0,0,0.04)] backdrop-blur md:p-10">
        <BlindBoxCard isDrawing={isDrawing} animate={animate} />
        <RarityProbabilityList />
        <CountdownTimer display={display} canDraw={canDraw} onDraw={handleDraw} isDrawing={isDrawing} />

        <div className="mb-6">
          <button
            onClick={handleGoToPet}
            disabled={!hasPets}
            className={`h-12 w-full rounded-xl border text-sm font-semibold transition-colors ${
              hasPets
                ? 'cursor-pointer border-gray-200 bg-white text-gray-700 hover:bg-gray-50'
                : 'cursor-not-allowed border-gray-100 bg-white text-gray-300'
            }`}
          >
            返回宠物
          </button>
        </div>

        <PetTagList />
      </section>
    </div>
  )
}

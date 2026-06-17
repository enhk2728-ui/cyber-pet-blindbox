import { useCallback, useState } from 'react'

export interface ToastMessage {
  id: number
  text: string
}

let toastId = 0

export function useToast() {
  const [toasts, setToasts] = useState<ToastMessage[]>([])

  const show = useCallback((text: string) => {
    const id = ++toastId
    setToasts((prev) => [...prev, { id, text }])
    setTimeout(() => {
      setToasts((prev) => prev.filter((toast) => toast.id !== id))
    }, 2500)
  }, [])

  return { toasts, show }
}

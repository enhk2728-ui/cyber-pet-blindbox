import type { ToastMessage } from '../hooks/useToast'

interface ToastProps {
  toasts: ToastMessage[]
}

export function ToastContainer({ toasts }: ToastProps) {
  if (toasts.length === 0) return null

  return (
    <div className="fixed right-4 top-4 z-50 flex max-w-[calc(100vw-2rem)] flex-col gap-2">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="max-w-xs rounded-lg bg-gray-900 px-4 py-2.5 text-sm text-white shadow-lg animate-[fadeIn_0.2s_ease-out]"
        >
          {toast.text}
        </div>
      ))}
    </div>
  )
}

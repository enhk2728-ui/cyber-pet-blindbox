import type { ReactNode } from 'react'
import { Sidebar } from './Sidebar'

interface AppShellProps {
  children: ReactNode
}

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="flex min-h-screen bg-[#f8f7f3]">
      <Sidebar />
      <main className="flex-1 flex justify-center px-4 py-6 md:py-10">
        <div className="w-full max-w-[620px]">{children}</div>
      </main>
    </div>
  )
}

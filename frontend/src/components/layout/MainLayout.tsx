import { useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Sidebar } from './Sidebar'
import { Topbar } from './Topbar'

export function MainLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [pathname])

  return (
    <div className="relative min-h-screen overflow-visible px-4 py-4 sm:px-6 sm:py-6">
      {isSidebarOpen ? (
        <button
          type="button"
          aria-label="Close navigation overlay"
          onClick={() => setIsSidebarOpen(false)}
          className="fixed inset-0 z-30 bg-slate-900/30 backdrop-blur-[1px] lg:hidden"
        />
      ) : null}

      <div className="mx-auto w-full max-w-[1320px] space-y-4">
        <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
        <div className="relative isolate min-w-0 space-y-4 lg:ml-[calc(15rem+2rem)] lg:w-[calc(100%-17rem)]">
          <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-[28px]">
            <div className="absolute -top-16 right-[-1rem] h-72 w-72 rounded-full bg-[radial-gradient(circle,_rgba(91,95,239,0.36)_0%,_rgba(91,95,239,0)_70%)] blur-xl" />
            <div className="absolute bottom-[-5rem] right-[14%] h-80 w-80 rounded-full bg-[radial-gradient(circle,_rgba(237,135,220,0.3)_0%,_rgba(237,135,220,0)_70%)] blur-xl" />
          </div>
          <Topbar
            isSidebarOpen={isSidebarOpen}
            onToggleSidebar={() => setIsSidebarOpen((prev) => !prev)}
          />
          <main>
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  )
}

import { useEffect, useState } from 'react'
import kaoutharLogo from '../assets/kb-knife-logo.png'

// Menus contextuels : un menu supplémentaire selon l'application active
const CONTEXT_MENU = {
  terminal: 'Shell',
  vscode: 'Go',
  postman: 'Collections',
  docker: 'Containers',
}

function MenuBar({ activeApp, onMinimizeActive, onCloseActive }) {
  // activeApp = { id, title } ou null (aucune fenêtre visible)
  const [now, setNow] = useState(new Date())
  const [windowMenuOpen, setWindowMenuOpen] = useState(false)

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000 * 30)
    return () => clearInterval(timer)
  }, [])

  const menus = ['File', 'Edit', 'View']
  if (activeApp && CONTEXT_MENU[activeApp.id]) menus.push(CONTEXT_MENU[activeApp.id])

  const date = now.toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric', month: 'short' })
  const time = now.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })

  const item = 'rounded px-2.5 py-0.5 hover:bg-white/15'

  return (
    <header className="fixed inset-x-0 top-0 z-[10000] flex h-7 select-none items-center justify-between border-b border-white/[0.08] bg-[#141416]/80 px-3 text-[13px] text-white backdrop-blur-[20px]">
      <nav className="flex items-center">
        {/* Logo Apple */}
          <img src={kaoutharLogo} alt="kaouthar logo" className="mr-3 h-6 w-10 object-contain"/>

        {/* Nom de l'application active */}
        <span className="mr-2 px-1 font-bold">{activeApp ? activeApp.title : 'kaoutharOS'}</span>

        {menus.map((name) => (
          <span key={name} className={`${item} cursor-default`}>
            {name}
          </span>
        ))}

        {/* Seul menu interactif : Window, car ses actions ont un vrai effet */}
        <div className="relative" onMouseLeave={() => setWindowMenuOpen(false)}>
          <button
            type="button"
            onClick={() => setWindowMenuOpen((o) => !o)}
            className={`${item} ${windowMenuOpen ? 'bg-white/15' : ''}`}
          >
            Window
          </button>
          {windowMenuOpen && (
            <ul className="absolute left-0 top-full mt-0.5 w-48 rounded-lg border border-[#48484A] bg-[#2C2C2E] p-1 shadow-xl backdrop-blur-2xl">
              <li>
                <button
                  disabled={!activeApp}
                  onClick={() => { onMinimizeActive(); setWindowMenuOpen(false) }}
                  className="w-full rounded px-3 py-1 text-left enabled:hover:bg-[#0A84FF] disabled:text-[#8E8E93]"
                >
                  Minimize
                </button>
              </li>
              <li>
                <button
                  disabled={!activeApp}
                  onClick={() => { onCloseActive(); setWindowMenuOpen(false) }}
                  className="w-full rounded px-3 py-1 text-left enabled:hover:bg-sky-600 disabled:text-white/30"
                >
                  Close Window
                </button>
              </li>
            </ul>
          )}
        </div>
        <span className={`${item} cursor-default`}>Help</span>
      </nav>

      {/* Indicateurs décoratifs + date/heure */}
      <div className="flex items-center gap-3">
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-label="Wi-Fi">
          <path d="M2 9a15 15 0 0 1 20 0M5.5 12.5a10 10 0 0 1 13 0M9 16a5 5 0 0 1 6 0" />
          <circle cx="12" cy="19" r="1" fill="currentColor" />
        </svg>
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-label="Bluetooth">
          <path d="M6 7l12 10-6 5V2l6 5L6 17" />
        </svg>
        <svg viewBox="0 0 28 14" className="h-3.5 w-6" fill="none" aria-label="Batterie">
          <rect x="1" y="1" width="23" height="12" rx="3.5" stroke="currentColor" strokeOpacity=".6" />
          <rect x="3" y="3" width="16" height="8" rx="2" fill="currentColor" />
          <path d="M26 5v4" stroke="currentColor" strokeOpacity=".6" strokeLinecap="round" />
        </svg>
        <span className="capitalize">{date}</span>
        <span>{time}</span>
      </div>
    </header>
  )
}

export default MenuBar

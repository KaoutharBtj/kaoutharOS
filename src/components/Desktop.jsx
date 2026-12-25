import { useState } from 'react'
import MenuBar from './MenuBar'
import Dock from './Dock'
import Window from './Window'
import Terminal from '../apps/Terminal'
import VSCode from '../apps/VSCode'
import Postman from '../apps/Postman'
import Docker from '../apps/Docker'
import AboutWidget from './AboutWidget'

// Configuration statique des apps : titre, composant, position et taille initiales
const APPS = {
  terminal: { title: 'Terminal', Component: Terminal, position: { x: 140, y: 70 }, size: { width: 680, height: 420 } },
  vscode: { title: 'Visual Studio Code', Component: VSCode, position: { x: 220, y: 110 }, size: { width: 980, height: 600 } },
  postman: { title: 'Postman', Component: Postman, position: { x: 300, y: 150 }, size: { width: 980, height: 600 } },
  docker: { title: 'Docker Desktop', Component: Docker, position: { x: 380, y: 190 }, size: { width: 980, height: 500  } },
}

// État initial : toutes les fenêtres existent, fermées
const initialWindows = Object.fromEntries(
  Object.keys(APPS).map((id) => [id, { isOpen: false, isMinimized: false, zIndex: 0 }]),
)

// Id de la fenêtre visible la plus haute dans la pile (ou null)
function getTopVisibleApp(windows) {
  let topId = null
  Object.entries(windows).forEach(([id, w]) => {
    if (w.isOpen && !w.isMinimized && (topId === null || w.zIndex > windows[topId].zIndex)) {
      topId = id
    }
  })
  return topId
}

function Desktop() {
  const [windows, setWindows] = useState(initialWindows)
  const [activeApp, setActiveApp] = useState(null)
  const [topZ, setTopZ] = useState(10)

  // Met à jour l'état d'une fenêtre et renvoie le nouvel état global
  const updateWindow = (id, changes) => {
    const next = { ...windows, [id]: { ...windows[id], ...changes } }
    setWindows(next)
    return next
  }

  const bringToFront = (id, changes = {}) => {
    const z = topZ + 1
    setTopZ(z)
    updateWindow(id, { ...changes, zIndex: z })
    setActiveApp(id)
  }

  // Clic dans le Dock : ouvre, restaure ou amène au premier plan
  const handleAppClick = (id) => bringToFront(id, { isOpen: true, isMinimized: false })

  // Clic dans une fenêtre : focus (seulement si elle n'est pas déjà active)
  const handleFocus = (id) => {
    if (id !== activeApp) bringToFront(id)
  }

  // La config de la fenêtre est conservée : seul son état change
  const handleClose = (id) => {
    const next = updateWindow(id, { isOpen: false, isMinimized: false })
    setActiveApp(getTopVisibleApp(next))
  }

  const handleMinimize = (id) => {
    const next = updateWindow(id, { isMinimized: true })
    setActiveApp(getTopVisibleApp(next))
  }

  return (
    <div className="relative h-full w-full overflow-hidden bg-gradient-to-b from-[#1C1C1E] to-[#2C2C2E]">
      <MenuBar
        activeApp={activeApp ? { id: activeApp, title: APPS[activeApp].title } : null}
        onMinimizeActive={() => activeApp && handleMinimize(activeApp)}
        onCloseActive={() => activeApp && handleClose(activeApp)}
      />
      <AboutWidget/>

      {Object.entries(APPS).map(([id, { title, Component, position, size }]) => {
        const win = windows[id]
        if (!win.isOpen) return null
        return (
          <Window
            key={id}
            title={title}
            zIndex={win.zIndex}
            isActive={activeApp === id}
            isMinimized={win.isMinimized}
            defaultPosition={position}
            defaultSize={size}
            onClose={() => handleClose(id)}
            onMinimize={() => handleMinimize(id)}
            onFocus={() => handleFocus(id)}
          >
            <Component />
          </Window>
        )
      })}

      <Dock onAppClick={handleAppClick} />
    </div>
  )
}

export default Desktop

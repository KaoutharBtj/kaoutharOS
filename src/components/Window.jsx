import { useRef, useState } from 'react'

// --- Mesures inspirées des fenêtres macOS ---------------------------------
const MENU_BAR_HEIGHT = 28 // px, doit rester cohérent avec MenuBar.jsx
const DOCK_SPACE = 0// px réservés en bas quand la fenêtre est agrandie
const TITLE_BAR_HEIGHT = 28 // px : hauteur d'une barre de titre macOS classique
const UNIFIED_BAR_HEIGHT = 36 // px : hauteur d'une barre de titre macOS classique
const MIN_VISIBLE = 96 // px de la fenêtre qui doivent rester visibles à l'écran

// Classes écrites en toutes lettres pour que Tailwind les détecte.
// Fenêtre inactive : pastilles grises, qui reprennent leur couleur au survol du groupe.
const COLORS = {
  close: { active: 'bg-[#ff5f57]', inactive: 'bg-[#5b5b5d] group-hover/lights:bg-[#ff5f57]' },
  minimize: { active: 'bg-[#febc2e]', inactive: 'bg-[#5b5b5d] group-hover/lights:bg-[#febc2e]' },
  zoom: { active: 'bg-[#28c840]', inactive: 'bg-[#5b5b5d] group-hover/lights:bg-[#28c840]' },
}

// Pastille "traffic light" : 12px, espacement 8px, couleurs macOS
function TrafficLight({ colorClass, label, onClick, isActive, children }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      onDoubleClick={(e) => e.stopPropagation()}
      className={`flex h-3 w-3 items-center justify-center rounded-full
        ring-[0.5px] ring-inset ring-black/25 outline-none transition-colors duration-150
        ${isActive ? colorClass.active : colorClass.inactive}`}
    >
      <span className="opacity-0 transition-opacity duration-100 group-hover/lights:opacity-100">
        {children}
      </span>
    </button>
  )
}

// Glyphes affichés au survol du groupe de boutons (comme sur macOS)
const glyph = 'h-[8px] w-[8px] text-black/60'

const CloseGlyph = () => (
  <svg viewBox="0 0 8 8" className={glyph} fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round">
    <path d="M1.5 1.5l5 5M6.5 1.5l-5 5" />
  </svg>
)
const MinimizeGlyph = () => (
  <svg viewBox="0 0 8 8" className={glyph} fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round">
    <path d="M1 4h6" />
  </svg>
)
const ZoomGlyph = ({ maximized }) =>
  maximized ? (
    <svg viewBox="0 0 8 8" className={glyph} fill="currentColor">
      <path d="M1 3.6h3.4V7zM7 4.4H3.6V1z" />
    </svg>
  ) : (
    <svg viewBox="0 0 8 8" className={glyph} fill="currentColor">
      <path d="M1 1h3.4L1 4.4zM7 7H3.6L7 3.6z" />
    </svg>
  )

function Window({
  title,
  zIndex,
  isActive,
  isMinimized,
  unifiedTitleBar = false,
  defaultPosition = { x: 120, y: 80 },
  defaultSize = { width: 720, height: 460 },
  onClose,
  onMinimize,
  onFocus,
  children,
}) {
  // État purement visuel de CETTE fenêtre (position et agrandissement).
  // L'état global (ouvert / minimisé / actif / z-index) reste dans Desktop.
  const [position, setPosition] = useState(defaultPosition)
  const [isMaximized, setIsMaximized] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const dragRef = useRef(null)

  // --- Drag par la barre de titre -----------------------------------------
  const handlePointerDown = (e) => {
    if (e.button !== 0 || isMaximized) return
    if (!canGrab(e)) return  
    if (e.target.closest('button')) return // ne pas démarrer un drag depuis les boutons
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      originX: position.x,
      originY: position.y,
    }
    e.currentTarget.setPointerCapture(e.pointerId)
    setIsDragging(true)
  }

  const canGrab = (e) => {
    if (!unifiedTitleBar) return true
    const top = e.currentTarget.getBoundingClientRect().top
    return e.clientY - top <= UNIFIED_BAR_HEIGHT && !e.target.closest('button, a, input')
  } 

  const handlePointerMove = (e) => {
    const drag = dragRef.current
    if (!drag) return
    const x = drag.originX + (e.clientX - drag.startX)
    const y = drag.originY + (e.clientY - drag.startY)
    setPosition({
      x: Math.min(Math.max(x, MIN_VISIBLE - defaultSize.width), window.innerWidth - MIN_VISIBLE),
      y: Math.min(Math.max(y, MENU_BAR_HEIGHT), window.innerHeight - TITLE_BAR_HEIGHT - 8),
    })
  }

  const endDrag = (e) => {
    if (!dragRef.current) return
    dragRef.current = null
    setIsDragging(false)
    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId)
    }
  }

  const toggleMaximize = () => setIsMaximized((m) => !m)
  const handleDoubleClick = (e) => {
    if (canGrab(e)) toggleMaximize()
  }

  // Mêmes gestionnaires : sur la barre de titre (mode normal) ou sur toute la fenêtre (mode unifié).
  const dragProps = {
    onPointerDown: handlePointerDown,
    onPointerMove: handlePointerMove,
    onPointerUp: endDrag,
    onPointerCancel: endDrag,
    onDoubleClick: handleDoubleClick,
  }

  // --- Géométrie : normale ou agrandie --------------------------------------
  const geometry = isMaximized
    ? {
        left: 0,
        top: MENU_BAR_HEIGHT,
        width: '100%',
        height: `calc(100% - ${MENU_BAR_HEIGHT + DOCK_SPACE}px)`,
      }
    : {
        left: position.x,
        top: position.y,
        width: defaultSize.width,
        height: defaultSize.height,
      }

  // Les transitions de géométrie sont coupées pendant le drag (sinon effet "élastique")
  const transition = isDragging
    ? 'none'
    : 'left 220ms cubic-bezier(.4,0,.2,1), top 220ms cubic-bezier(.4,0,.2,1), width 220ms cubic-bezier(.4,0,.2,1), height 220ms cubic-bezier(.4,0,.2,1), transform 260ms cubic-bezier(.4,0,.2,1), opacity 200ms ease, box-shadow 200ms ease'

  return (
    <div
      onMouseDownCapture={onFocus}
      {...(unifiedTitleBar ? dragProps : {})} 
      aria-hidden={isMinimized}
      className={`absolute flex max-w-full flex-col overflow-hidden rounded-xl
        border-[0.5px] border-[#48484A] bg-[#2C2C2E]
        animate-window-open
        ${isMinimized ? 'pointer-events-none opacity-0' : 'opacity-100'}
        ${isActive ? 'shadow-window-active' : 'shadow-window-inactive'}`}
      style={{
        ...geometry,
        zIndex: isMaximized ? 6000 + zIndex : zIndex,
        transition,
        transformOrigin: '50% 100%',
        transform: isMinimized ? 'translateY(30%) scale(0.35)' : 'none',
      }}
    >
      {/* ---- Barre de titre ---- */}
      <div
          {...(unifiedTitleBar ? {} : dragProps)}
          style={{ height: unifiedTitleBar ? UNIFIED_BAR_HEIGHT : TITLE_BAR_HEIGHT }}
          className={`select-none items-center ${
            unifiedTitleBar
              ? 'absolute left-0 top-0 z-10 flex'
              : `relative flex shrink-0 border-b border-[#48484A] bg-[#3A3A3C] ${isMaximized ? '' : 'cursor-default'}`
          }`}
      >
        {/* Traffic lights */}
        <div className="group/lights flex items-center gap-2 pl-[13px]">
          <TrafficLight colorClass={COLORS.close} label="Fermer" isActive={isActive} onClick={onClose}>
            <CloseGlyph />
          </TrafficLight>
          <TrafficLight colorClass={COLORS.minimize} label="Réduire" isActive={isActive} onClick={onMinimize}>
            <MinimizeGlyph />
          </TrafficLight>
          <TrafficLight
            colorClass={COLORS.zoom}
            label={isMaximized ? 'Restaurer' : 'Agrandir'}
            isActive={isActive}
            onClick={toggleMaximize}
          >
            <ZoomGlyph maximized={isMaximized} />
          </TrafficLight>
        </div>

        {/* Titre centré, indépendant de la largeur des boutons */}
        {!unifiedTitleBar && (
          <span
            className={`pointer-events-none absolute inset-x-0 truncate px-20 text-center text-[13px] font-semibold
              transition-colors duration-200 ${isActive ? 'text-white' : 'text-[#8E8E93]'}`}
          >
            {title}
          </span>
        )}
      </div>

      {/* ---- Contenu de l'application ---- */}
      <div className="min-h-0 flex-1 overflow-auto bg-[#2C2C2E] text-white">{children}</div>
    </div>
  )
}

export default Window

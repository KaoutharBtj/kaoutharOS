import { ArrowLeft, ArrowRight, Search, PanelLeft, PanelBottom, PanelRight, LayoutGrid } from 'lucide-react'

// Bouton décoratif : même apparence qu'une vraie icône, mais sans action et plus discret.
function DecorativeIcon({ label, icon: Icon }) {
  return (
    <button type="button" title={label} aria-label={label} className="flex h-6 w-6 cursor-default items-center justify-center rounded text-[#636366]">
      <Icon className="h-4 w-4" />
    </button>
  )
}

function TitleBar({ isSidebarOpen, onToggleSidebar, onOpenSearch }) {
  return (
    <div className="grid h-9 shrink-0 grid-cols-[1fr_minmax(0,28rem)_1fr] items-center gap-3 border-b border-[#48484A] bg-[#2C2C2E] px-3">
      {/* Gauche : navigation (décorative) */}
      <div className="flex items-center gap-1">
        <DecorativeIcon label="Go Back" icon={ArrowLeft} />
        <DecorativeIcon label="Go Forward" icon={ArrowRight} />
      </div>

      {/* Centre : la barre de recherche ouvre le panneau Search */}
      <button
        type="button"
        onClick={onOpenSearch}
        className="flex h-6 w-full items-center justify-center gap-2 rounded-md border border-[#48484A] bg-[#1C1C1E] text-[12px] text-[#AEAEB2] transition-colors hover:bg-[#3A3A3C]"
      >
        <svg {...svgProps} className="h-3.5 w-3.5"><circle cx="11" cy="11" r="6" /><path d="M16 16l5 5" /></svg>
        Search
      </button>

      {/* Droite : l'icône de gauche affiche/masque la barre latérale, les autres sont décoratives */}
      <div className="flex items-center justify-end gap-1">
        <button
          type="button"
          title={isSidebarOpen ? 'Hide Primary Side Bar' : 'Show Primary Side Bar'}
          aria-label={isSidebarOpen ? 'Hide Primary Side Bar' : 'Show Primary Side Bar'}
          onClick={onToggleSidebar}
          className="flex h-6 w-6 items-center justify-center rounded text-[#AEAEB2] transition-colors hover:bg-[#3A3A3C] hover:text-white"
        >
          <svg {...svgProps} className="h-4 w-4">
            <rect x="3" y="4" width="18" height="16" rx="2" />
            <path d="M9 4v16" />
            {isSidebarOpen && <path d="M3 6a2 2 0 0 1 2-2h4v16H5a2 2 0 0 1-2-2z" fill="currentColor" />}
          </svg>
        </button>
        <DecorativeIcon label="Toggle Panel" icon={PanelBottom} />
        <DecorativeIcon label="Toggle Secondary Side Bar" icon={PanelRight} />
        <DecorativeIcon label="Customize Layout" icon={LayoutGrid} />
      </div>
    </div>
  )
}

export default TitleBar

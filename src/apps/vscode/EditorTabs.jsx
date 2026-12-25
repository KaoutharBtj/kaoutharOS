import FileIcon from './FileIcon'

function EditorTabs({ openFiles, activeFileId, onSelectTab, onCloseTab }) {
  return (
    <div className="flex shrink-0 overflow-x-auto border-b border-[#48484A] bg-[#2C2C2E] [scrollbar-width:none]">
      {openFiles.map((file) => {
        const isActive = file.id === activeFileId
        return (
          <div
            key={file.id}
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelectTab(file.id)}
            className={`group flex shrink-0 cursor-pointer items-center gap-2 border-r border-t-2 border-r-[#48484A] px-3 py-2 text-[13px] ${
              isActive
                ? 'border-t-[#0A84FF] bg-[#1C1C1E] text-white'
                : 'border-t-transparent text-[#AEAEB2] hover:bg-[#3A3A3C]'
            }`}
          >
            <FileIcon kind={file.kind} />
            <span>{file.name}</span>
            <button
              type="button"
              aria-label={`Close ${file.name}`}
              onClick={(e) => {
                e.stopPropagation() // sinon le clic remonterait au <div> parent et re-sélectionnerait l'onglet qu'on ferme
                onCloseTab(file.id)
              }}
              className={`flex h-4 w-4 items-center justify-center rounded text-[#AEAEB2] hover:bg-[#48484A] hover:text-white ${
                isActive ? '' : 'opacity-0 group-hover:opacity-100'
              }`}
            >
              <svg viewBox="0 0 8 8" className="h-2 w-2" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
                <path d="M1 1l6 6M7 1L1 7" />
              </svg>
            </button>
          </div>
        )
      })}
    </div>
  )
}

export default EditorTabs

import FileIcon from './FileIcon'

// Composant récursif : un dossier se rend lui-même pour ses enfants.
// Il ne possède aucun état : tout arrive par props, tout remonte par callbacks.
function FileTree({ nodes, depth = 0, expandedFolders, activeFileId, onToggleFolder, onOpenFile }) {
  // Les valeurs dynamiques ne peuvent pas être des classes Tailwind : on utilise un style en ligne.
  const indent = 8 + depth * 12

  return (
    <ul>
      {nodes.map((node) => {
        if (node.type === 'folder') {
          const isExpanded = expandedFolders.includes(node.id)
          return (
            <li key={node.id}>
              <button
                type="button"
                onClick={() => onToggleFolder(node.id)}
                style={{ paddingLeft: indent }}
                className="flex w-full items-center gap-1.5 py-[3px] pr-2 text-left text-[13px] text-white hover:bg-[#3A3A3C]/60"
              >
                <svg
                  viewBox="0 0 16 16"
                  className={`h-3 w-3 shrink-0 text-[#AEAEB2] transition-transform ${isExpanded ? 'rotate-90' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M6 3l5 5-5 5" />
                </svg>
                {node.name}
              </button>

              {/* Rendu conditionnel : les enfants n'existent dans le DOM que si le dossier est ouvert */}
              {isExpanded && (
                <FileTree
                  nodes={node.children}
                  depth={depth + 1}
                  expandedFolders={expandedFolders}
                  activeFileId={activeFileId}
                  onToggleFolder={onToggleFolder}
                  onOpenFile={onOpenFile}
                />
              )}
            </li>
          )
        }

        const isActive = node.id === activeFileId
        return (
          <li key={node.id}>
            <button
              type="button"
              onClick={() => onOpenFile(node.id)}
              style={{ paddingLeft: indent + 16 }} // +16 : aligne le fichier avec le nom des dossiers (après le chevron)
              className={`flex w-full items-center gap-1.5 py-[3px] pr-2 text-left text-[13px] ${
                isActive ? 'bg-[#3A3A3C] text-white' : 'text-[#AEAEB2] hover:bg-[#3A3A3C]/60'
              }`}
            >
              <FileIcon kind={node.kind} />
              <span className="truncate">{node.name}</span>
            </button>
          </li>
        )
      })}
    </ul>
  )
}

export default FileTree

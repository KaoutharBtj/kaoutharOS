import { useState } from 'react'
import FileIcon from './FileIcon'
import { allFiles } from './ProjectData'

function SearchPanel({ activeFileId, onOpenFile }) {
  // Composant contrôlé : React (et non le DOM) est la source de vérité de ce que contient l'input.
  const [query, setQuery] = useState('')

  // Valeur DÉRIVÉE : on la recalcule à chaque rendu, on ne la stocke pas dans un state.
  const q = query.trim().toLowerCase()
  const results = q
    ? allFiles.filter(
        (file) => file.name.toLowerCase().includes(q) || file.content?.toLowerCase().includes(q),
      )
    : []

  return (
    <div className="flex h-full flex-col">
      <h2 className="px-4 py-2.5 text-[11px] font-semibold tracking-wider text-[#AEAEB2]">SEARCH</h2>

      <div className="px-3 pb-2">
        <input
          type="text"
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search in files"
          className="w-full rounded border border-[#48484A] bg-[#1C1C1E] px-2 py-1 text-[13px] text-white placeholder:text-[#8E8E93] focus:border-[#0A84FF] focus:outline-none"
        />
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto">
        {q && results.length === 0 && (
          <p className="px-4 py-2 text-[12px] text-[#8E8E93]">No results for “{query.trim()}”.</p>
        )}

        <ul>
          {results.map((file) => (
            <li key={file.id}>
              <button
                type="button"
                onClick={() => onOpenFile(file.id)}
                className={`flex w-full items-center gap-2 px-4 py-1 text-left ${
                  file.id === activeFileId ? 'bg-[#3A3A3C]' : 'hover:bg-[#3A3A3C]/60'
                }`}
              >
                <FileIcon kind={file.kind} />
                <span className="min-w-0">
                  <span className="block truncate text-[13px] text-white">{file.name}</span>
                  <span className="block truncate text-[11px] text-[#8E8E93]">{file.path}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default SearchPanel

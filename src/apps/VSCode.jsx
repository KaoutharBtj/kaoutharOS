import { useState } from 'react'
import ActivityBar from './vscode/ActivityBar'
import Explorer from './vscode/Explorer'
import SearchPanel from './vscode/SearchPanel'
import Editor from './vscode/Editor'
import { getFileById } from './vscode/ProjectData'

// VSCode est le PROPRIÉTAIRE de tout l'état partagé de l'application.
// Les enfants reçoivent des valeurs (props) et des fonctions (callbacks) pour demander un changement.
function VSCode() {
  const [activeSection, setActiveSection] = useState('explorer') // 'explorer' | 'search'
  const [expandedFolders, setExpandedFolders] = useState(['resume']) // id des dossiers ouverts
  const [openFileIds, setOpenFileIds] = useState(['resume-profile']) // id des onglets, dans l'ordre
  const [activeFileId, setActiveFileId] = useState('resume-profile') // id de l'onglet actif ou null

  // Pas d'état dupliqué : on stocke des id, on DÉRIVE les objets fichier à chaque rendu.
  const openFiles = openFileIds.map(getFileById)
  const activeFile = activeFileId ? getFileById(activeFileId) : null

  // Nouvel état = nouvelle valeur (jamais de push / splice / mutation directe).
  const toggleFolder = (folderId) =>
    setExpandedFolders((prev) =>
      prev.includes(folderId) ? prev.filter((id) => id !== folderId) : [...prev, folderId],
    )

  const openFile = (fileId) => {
    setOpenFileIds((prev) => (prev.includes(fileId) ? prev : [...prev, fileId]))
    setActiveFileId(fileId)
  }

  const closeFile = (fileId) => {
    const index = openFileIds.indexOf(fileId)
    const remaining = openFileIds.filter((id) => id !== fileId)
    setOpenFileIds(remaining)

    // Si on ferme l'onglet actif : on active son voisin de droite, sinon de gauche, sinon rien.
    if (fileId === activeFileId) {
      setActiveFileId(remaining[index] ?? remaining[index - 1] ?? null)
    }
  }

  return (
    <div className="flex h-full overflow-hidden bg-[#1C1C1E] text-[13px] text-white">
      <ActivityBar activeSection={activeSection} onSelectSection={setActiveSection} />

      <aside className="w-56 shrink-0 border-r border-[#48484A] bg-[#2C2C2E]">
        {activeSection === 'explorer' ? (
          <Explorer
            expandedFolders={expandedFolders}
            activeFileId={activeFileId}
            onToggleFolder={toggleFolder}
            onOpenFile={openFile}
          />
        ) : (
          <SearchPanel activeFileId={activeFileId} onOpenFile={openFile} />
        )}
      </aside>

      <Editor
        openFiles={openFiles}
        activeFile={activeFile}
        onSelectTab={setActiveFileId}
        onCloseTab={closeFile}
      />
    </div>
  )
}

export default VSCode

import FileTree from './FileTree'
import { portfolioTree } from './ProjectData'

function Explorer({ expandedFolders, activeFileId, onToggleFolder, onOpenFile }) {
  return (
    <div className="flex h-full flex-col">
      <h2 className="px-4 py-2.5 text-[11px] font-semibold tracking-wider text-[#AEAEB2]">EXPLORER</h2>
      <p className="px-2 py-1 text-[11px] font-bold tracking-wide text-white">PORTFOLIO</p>
      <div className="min-h-0 flex-1 overflow-y-auto pb-2">
        <FileTree
          nodes={portfolioTree}
          expandedFolders={expandedFolders}
          activeFileId={activeFileId}
          onToggleFolder={onToggleFolder}
          onOpenFile={onOpenFile}
        />
      </div>
    </div>
  )
}

export default Explorer

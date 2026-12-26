import EditorTabs from './EditorTabs'
import FileContent from './FileContent'
import logo from '../../assets/kb-knife-logo-2-black.png'

function Editor({ openFiles, activeFile, onSelectTab, onCloseTab }) {
  return (
    <div className="flex min-w-0 flex-1 flex-col bg-[#1C1C1E]">
      {openFiles.length > 0 && (
        <EditorTabs
          openFiles={openFiles}
          activeFileId={activeFile?.id}
          onSelectTab={onSelectTab}
          onCloseTab={onCloseTab}
        />
      )}

      {/* key={activeFile.id} : changer de fichier recrée ce bloc, donc le défilement repart en haut */}
      <div key={activeFile?.id} className="min-h-0 flex-1 overflow-auto">
        {activeFile ? (
          <FileContent file={activeFile} />
        ) : (
          <div className="flex h-full items-center justify-center">
            <img src={logo} alt="" draggable="false" className="h-64 w-64 select-none object-contain opacity-40" />
          </div>
        )}
      </div>
    </div>
  )
}

export default Editor

import EditorTabs from './EditorTabs'
import FileContent from './FileContent'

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
          <div className="flex h-full flex-col items-center justify-center gap-2 text-center text-[#8E8E93]">
            <p className="text-lg text-[#AEAEB2]">No file open</p>
            <p className="text-[13px]">Pick a file in the Explorer to start reading.</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Editor

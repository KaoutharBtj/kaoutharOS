import { ChevronsRightLeft, CircleX, TriangleAlert, Users, Bell } from 'lucide-react'

const KIND_LABEL = { markdown: 'Markdown', json: 'JSON', pdf: 'PDF' }

// Barre d'état : seule l'information "type du fichier actif" est réelle (dérivée de activeFile).
// Le reste est décoratif.
function StatusBar({ activeFile }) {
  return (
    <footer className="flex h-6 shrink-0 select-none items-center justify-between border-t border-[#48484A] bg-[#2C2C2E] text-[12px] text-[#AEAEB2]">
      <div className="flex h-full items-center">
        <span title="Open a Remote Window" className="flex h-full w-9 items-center justify-center bg-[#0A84FF] text-white">
          <ChevronsRightLeft className="h-3.5 w-3.5" />   
        </span>
        <span className="flex items-center gap-1 px-2.5" title="No problems">
          <CircleX className="h-3.5 w-3.5" />
          0
          <TriangleAlert className="ml-1 h-3.5 w-3.5" />
          0
        </span>
        <span className="flex items-center gap-1.5 px-2.5">
          <Users className="h-3.5 w-3.5" />
          Live Share
        </span>
      </div>

      <div className="flex h-full items-center">
        {activeFile && <span className="px-2.5">{KIND_LABEL[activeFile.kind]}</span>}
        <button type="button" title="No new notifications" aria-label="Notifications" className="flex h-full w-8 cursor-default items-center justify-center hover:bg-[#3A3A3C]">
          <Bell className="h-3.5 w-3.5" />
        </button>
      </div>
    </footer>
  )
}

export default StatusBar

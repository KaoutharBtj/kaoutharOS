// Icône de fichier, colorée selon le type (la couleur vient des icônes, pas de l'interface).
import { FileText, FileJson, File } from 'lucide-react'
const ICONS = { markdown: FileText, json: FileJson, pdf: File }

const COLORS = {
  markdown: 'text-[#64D2FF]',
  json: 'text-[#FFD60A]',
  pdf: 'text-[#FF453A]',
}

function FileIcon({ kind }) {
  return (
    <svg
      viewBox="0 0 16 16"
      className={`h-4 w-4 shrink-0 ${COLORS[kind] ?? 'text-[#AEAEB2]'}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinejoin="round"
    >
      <path d="M4 1.5h5l3.5 3.5v9a.5.5 0 0 1-.5.5H4a.5.5 0 0 1-.5-.5v-12A.5.5 0 0 1 4 1.5z" />
      <path d="M9 1.5V5h3.5" />
    </svg>
  )
}

export default FileIcon

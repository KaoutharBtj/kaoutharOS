import { Files, Search, Blocks, Monitor, CircleUser, Settings } from 'lucide-react'
import runIcon from '../../assets/vscode-icons/run.png'
import branchIcon from '../../assets/vscode-icons/branch.png'

// URL ouverte par l'icône "Source Control". TODO : vérifie que c'est bien ton profil GitHub.
const GITHUB_URL = 'https://github.com/KaoutharBtj'

// kind : ce que fait l'icône
//  - 'section' : change le panneau de la barre latérale (Explorer / Search)
//  - 'file'    : ouvre un fichier du portfolio dans l'éditeur (target = id du fichier)
//  - 'link'    : ouvre un lien externe dans un nouvel onglet
//  - 'none'    : purement décoratif (aucune action, couleur plus discrète)
//
// Chaque ligne doit avoir SOIT `icon` (composant Lucide), SOIT `image` (fichier de src/assets).
 const ITEMS = [
  { id: 'explorer', label: 'Explorer', kind: 'section', group: 'top', icon: Files },
  { id: 'search', label: 'Search', kind: 'section', group: 'top', icon: Search },
  { id: 'source-control', label: 'Source Control: my GitHub', kind: 'link', href: GITHUB_URL, group: 'top', image: branchIcon },
  { id: 'run', label: 'Run and Debug', kind: 'none', group: 'top', image: runIcon },
  { id: 'extensions', label: 'Extensions: my skills', kind: 'file', target: 'skills-json', group: 'top', icon: Blocks },
  { id: 'remote', label: 'Remote Explorer', kind: 'none', group: 'top', icon: Monitor },
  { id: 'account', label: 'Account: contact me', kind: 'file', target: 'contact-md', group: 'bottom', icon: CircleUser },
  { id: 'settings', label: 'Manage', kind: 'none', group: 'bottom', icon: Settings },
]

const itemClass = 'group flex h-12 w-full items-center justify-center border-l-2'

// Défini au niveau du module (pas dans ActivityBar) : un composant déclaré à l'intérieur d'un autre
// serait recréé à chaque rendu, donc démonté et remonté à chaque fois.
function ActivityItem({ item, isActive, onSelectSection, onOpenFile }) {
  const Icon = item.icon

  // Image si l'élément en a une, sinon icône Lucide. Utilisé par les trois branches ci-dessous.
  const svg = item.image ? (
    <img src={item.image} alt="" className="h-6 w-6 object-contain opacity-70 group-hover:opacity-100 group-active:opacity-100"/>
  ) : (
    <Icon className="h-6 w-6" strokeWidth={1.5} />
  )

  if (item.kind === 'none') {
    return (
      <button type="button" title={item.label} aria-label={item.label} className={`${itemClass} cursor-default border-transparent text-[#636366]`}>
        {svg}
      </button>
    )
  }

  if (item.kind === 'link') {
    return (
      <a href={item.href} target="_blank" rel="noreferrer" title={item.label} aria-label={item.label} className={`${itemClass} border-transparent text-[#8E8E93] hover:text-white active:text-white`}>
        {svg}
      </a>
    )
  }

  const handleClick = item.kind === 'section' ? () => onSelectSection(item.id) : () => onOpenFile(item.target)
  return (
    <button
      type="button"
      title={item.label}
      aria-label={item.label}
      onClick={handleClick}
      className={`${itemClass} ${isActive ? 'border-white text-white' : 'border-transparent text-[#8E8E93] hover:text-white active:text-white'}`}
    >
      {svg}
    </button>
  )
}

// Composant "bête" : il affiche les icônes et signale les clics. L'état vit dans VSCode.jsx.
function ActivityBar({ activeSection, isSidebarOpen, onSelectSection, onOpenFile }) {
  const renderGroup = (group) =>
    ITEMS.filter((item) => item.group === group).map((item) => (
      <ActivityItem
        key={item.id}
        item={item}
        isActive={item.kind === 'section' && item.id === activeSection && isSidebarOpen}
        onSelectSection={onSelectSection}
        onOpenFile={onOpenFile}
      />
    ))

  return (
    <nav className="flex w-12 shrink-0 flex-col justify-between border-r border-[#48484A] bg-[#1C1C1E] py-1">
      <div>{renderGroup('top')}</div>
      <div>{renderGroup('bottom')}</div>
    </nav>
  )
}

export default ActivityBar
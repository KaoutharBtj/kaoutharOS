// Source de vérité du contenu du portfolio : l'arbre de fichiers affiché dans l'Explorer.
// Les textes markdown vivent dans ./content/*.md (importés en texte brut avec ?raw),
// pour pouvoir les écrire dans de vrais fichiers markdown plutôt que dans des chaînes JS.
import profileMd from './content/profile.md?raw'
import contactMd from './content/contact.md?raw'
import skillsJson from './content/technical-skills.json?raw'

import obReadme from './content/projects/ob-agent-readme.md?raw'
import obArchitecture from './content/projects/ob-agent-architecture.md?raw'
import obFeatures from './content/projects/ob-agent-features.md?raw'
import obChallenges from './content/projects/ob-agent-challenges.md?raw'

import eurafricReadme from './content/projects/eurafric-readme.md?raw'
import eurafricArchitecture from './content/projects/eurafric-architecture.md?raw'
import eurafricFeatures from './content/projects/eurafric-features.md?raw'

import immobookReadme from './content/projects/immobook-readme.md?raw'
import immobookFeatures from './content/projects/immobook-features.md?raw'

import oncfReadme from './content/projects/oncf-crm-readme.md?raw'
import oncfFeatures from './content/projects/oncf-crm-features.md?raw'

// Le PDF est servi tel quel depuis le dossier public/ (pas importé).
const CV_URL = '/Kaouthar_Boutjanouite_CV.pdf'

// Un fichier : { id, type: 'file', name, kind: 'markdown' | 'json' | 'pdf', content | url }
// Un dossier : { id, type: 'folder', name, children: [...] }
// Les id doivent être uniques : ils servent de clés React ET d'identifiants dans l'état.
export const portfolioTree = [
  {
    id: 'resume',
    type: 'folder',
    name: 'RESUME',
    children: [
      { id: 'resume-cv', type: 'file', name: 'Kaouthar_Boutjanouite_CV.pdf', kind: 'pdf', url: CV_URL },
      { id: 'resume-profile', type: 'file', name: 'profile.md', kind: 'markdown', content: profileMd },
    ],
  },
  {
    id: 'projects',
    type: 'folder',
    name: 'PROJECTS',
    children: [
      {
        id: 'ob-agent',
        type: 'folder',
        name: 'OB-Agent',
        children: [
          { id: 'ob-agent-readme', type: 'file', name: 'README.md', kind: 'markdown', content: obReadme },
          { id: 'ob-agent-architecture', type: 'file', name: 'architecture.md', kind: 'markdown', content: obArchitecture },
          { id: 'ob-agent-features', type: 'file', name: 'features.md', kind: 'markdown', content: obFeatures },
          { id: 'ob-agent-challenges', type: 'file', name: 'challenges.md', kind: 'markdown', content: obChallenges },
        ],
      },
      {
        id: 'eurafric',
        type: 'folder',
        name: 'Eurafric',
        children: [
          { id: 'eurafric-readme', type: 'file', name: 'README.md', kind: 'markdown', content: eurafricReadme },
          { id: 'eurafric-architecture', type: 'file', name: 'architecture.md', kind: 'markdown', content: eurafricArchitecture },
          { id: 'eurafric-features', type: 'file', name: 'features.md', kind: 'markdown', content: eurafricFeatures },
        ],
      },
      {
        id: 'immobook',
        type: 'folder',
        name: 'ImmoBook',
        children: [
          { id: 'immobook-readme', type: 'file', name: 'README.md', kind: 'markdown', content: immobookReadme },
          { id: 'immobook-features', type: 'file', name: 'features.md', kind: 'markdown', content: immobookFeatures },
        ],
      },
      {
        id: 'oncf-crm',
        type: 'folder',
        name: 'ONCF-CRM',
        children: [
          { id: 'oncf-crm-readme', type: 'file', name: 'README.md', kind: 'markdown', content: oncfReadme },
          { id: 'oncf-crm-features', type: 'file', name: 'features.md', kind: 'markdown', content: oncfFeatures },
        ],
      },
    ],
  },
  {
    id: 'skills',
    type: 'folder',
    name: 'SKILLS',
    children: [
      { id: 'skills-json', type: 'file', name: 'technical-skills.json', kind: 'json', content: skillsJson },
    ],
  },
  {
    id: 'contact',
    type: 'folder',
    name: 'CONTACT',
    children: [
      { id: 'contact-md', type: 'file', name: 'contact.md', kind: 'markdown', content: contactMd },
    ],
  },
]

// Aplatit l'arbre en liste de fichiers, avec le chemin du dossier parent (ex. "PROJECTS / OB-Agent").
function flatten(nodes, path = []) {
  return nodes.flatMap((node) =>
    node.type === 'folder'
      ? flatten(node.children, [...path, node.name])
      : [{ ...node, path: path.join(' / ') }],
  )
}

export const allFiles = flatten(portfolioTree)

const filesById = Object.fromEntries(allFiles.map((file) => [file.id, file]))

// L'état de l'app ne stocke que des id ; on retrouve l'objet fichier ici.
export const getFileById = (id) => filesById[id]

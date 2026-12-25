import ReactMarkdown from 'react-markdown'

// --- Markdown : chaque balise est associée à des classes Tailwind (pas de plugin typography) ---
// react-markdown passe une prop `node` à chaque composant : on la retire pour ne pas la copier sur le DOM.
function withoutNode(props) {
  const rest = { ...props }
  delete rest.node
  return rest
}

const styled = (Tag, className) =>
  function Styled(props) {
    return <Tag className={className} {...withoutNode(props)} />
  }

const markdownComponents = {
  h1: styled('h1', 'mb-5 border-b border-[#48484A] pb-3 text-3xl font-semibold text-white'),
  h2: styled('h2', 'mb-3 mt-8 text-xl font-semibold text-white'),
  h3: styled('h3', 'mb-2 mt-6 text-base font-semibold text-white'),
  p: styled('p', 'my-3 leading-relaxed text-[#AEAEB2]'),
  ul: styled('ul', 'my-3 list-disc space-y-1 pl-6 text-[#AEAEB2]'),
  ol: styled('ol', 'my-3 list-decimal space-y-1 pl-6 text-[#AEAEB2]'),
  strong: styled('strong', 'font-semibold text-white'),
  hr: styled('hr', 'my-6 border-[#48484A]'),
  blockquote: styled('blockquote', 'my-4 rounded-r border-l-4 border-[#48484A] bg-[#2C2C2E] px-4 py-1 text-[#AEAEB2]'),
  pre: styled('pre', 'my-4 overflow-x-auto rounded-lg border border-[#48484A] bg-[#2C2C2E] p-4 font-mono text-[13px] leading-relaxed text-[#AEAEB2]'),
  a: (props) => (
    <a className="text-[#0A84FF] hover:underline" target="_blank" rel="noreferrer" {...withoutNode(props)} />
  ),
  // `code` sert à la fois au code en ligne et aux blocs (à l'intérieur de <pre>).
  // Un bloc contient toujours un retour à la ligne final : c'est ce qui les distingue.
  code: (props) =>
    String(props.children).includes('\n') ? (
      <code {...withoutNode(props)} />
    ) : (
      <code className="rounded bg-[#3A3A3C] px-1.5 py-0.5 font-mono text-[0.9em] text-white" {...withoutNode(props)} />
    ),
}

function MarkdownView({ content }) {
  return (
    <article className="mx-auto max-w-3xl px-8 py-8 text-[14px]">
      <ReactMarkdown components={markdownComponents}>{content}</ReactMarkdown>
    </article>
  )
}

// --- JSON : texte formaté avec numéros de ligne et coloration simple ---
// 1) une chaîne ("…") éventuellement suivie de ":" (alors c'est une clé), 2) true/false/null, 3) un nombre.
const JSON_TOKEN = /("(?:\\.|[^"\\])*")(\s*:)?|\b(true|false|null)\b|(-?\d+(?:\.\d+)?)/g

function renderJsonLine(line) {
  const parts = []
  let last = 0
  for (const match of line.matchAll(JSON_TOKEN)) {
    if (match.index > last) parts.push(line.slice(last, match.index))
    const [text, string, colon] = match
    if (string) {
      parts.push(
        <span key={match.index} className={colon ? 'text-[#64D2FF]' : 'text-[#FF9F0A]'}>
          {string}
        </span>,
      )
      if (colon) parts.push(colon)
    } else {
      parts.push(
        <span key={match.index} className="text-[#30D158]">
          {text}
        </span>,
      )
    }
    last = match.index + text.length
  }
  parts.push(line.slice(last))
  return parts
}

function CodeView({ content }) {
  const lines = content.trimEnd().split('\n')
  return (
    <pre className="min-w-max py-4 font-mono text-[13px] leading-6 text-[#AEAEB2]">
      {lines.map((line, index) => (
        // La liste ne change jamais d'ordre : ici l'index est une clé acceptable.
        <div key={index} className="flex">
          <span className="w-12 shrink-0 select-none pr-4 text-right text-[#8E8E93]">{index + 1}</span>
          <code>{renderJsonLine(line)}</code>
        </div>
      ))}
    </pre>
  )
}

// --- PDF : aperçu natif du navigateur, avec un lien de secours ---
function PdfView({ file }) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex shrink-0 items-center justify-between border-b border-[#48484A] bg-[#2C2C2E] px-4 py-1.5 text-[12px] text-[#AEAEB2]">
        <span>PDF preview</span>
        <a href={file.url} download className="text-[#0A84FF] hover:underline">
          Download
        </a>
      </div>
      <iframe title={file.name} src={file.url} className="min-h-0 flex-1 border-0 bg-white" />
    </div>
  )
}

// Rendu conditionnel selon le type de fichier (rendu piloté par les données).
function FileContent({ file }) {
  if (file.kind === 'markdown') return <MarkdownView content={file.content} />
  if (file.kind === 'json') return <CodeView content={file.content} />
  if (file.kind === 'pdf') return <PdfView file={file} />
  return <p className="p-6 text-[#8E8E93]">Unsupported file type.</p>
}

export default FileContent

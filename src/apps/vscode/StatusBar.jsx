import { useState } from 'react'
import { UserRound, MapPin, Languages, Briefcase, Download, Bell } from 'lucide-react'

// TODO : remplace ces valeurs par tes vraies informations.
const LOCATION = 'Your city, Country'
const LANGUAGES = 'English · French'
const CV_URL = '/Kaouthar_Boutjanouite_CV.pdf'

const KIND_LABEL = { markdown: 'Markdown', json: 'JSON', pdf: 'PDF' }

const clickable = 'flex h-full items-center gap-1.5 px-2.5 hover:bg-[#3A3A3C]'
const info = 'flex h-full cursor-default items-center gap-1.5 px-2.5'

// Barre d'état : chaque élément parle de ton CV.
// - cliquables : "About me", "Open to opportunities", "Download CV", cloche
// - informatifs : lieu, langues, type du fichier actif
function StatusBar({ activeFile, onOpenFile }) {
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false)

  const openFileAndClose = (fileId) => {
    onOpenFile(fileId)
    setIsNotificationsOpen(false)
  }

  return (
    <footer className="relative flex h-6 shrink-0 select-none items-center justify-between border-t border-[#48484A] bg-[#2C2C2E] text-[12px] text-[#AEAEB2]">
      <div className="flex h-full items-center">
        <button
          type="button"
          title="About me"
          aria-label="About me"
          onClick={() => onOpenFile('resume-profile')}
          className="flex h-full w-9 items-center justify-center bg-[#0A84FF] text-white hover:brightness-110"
        >
          <UserRound className="h-3.5 w-3.5" />
        </button>

        <span className={info} title="Location">
          <MapPin className="h-3.5 w-3.5" />
          {LOCATION}
        </span>

        <span className={info} title="Languages">
          <Languages className="h-3.5 w-3.5" />
          {LANGUAGES}
        </span>

        <button type="button" title="Contact me" onClick={() => onOpenFile('contact-md')} className={clickable}>
          <Briefcase className="h-3.5 w-3.5" />
          Open to opportunities
        </button>
      </div>

      <div className="flex h-full items-center">
        {activeFile && <span className="px-2.5">{KIND_LABEL[activeFile.kind]}</span>}

        <a href={CV_URL} download title="Download my CV" className={clickable}>
          <Download className="h-3.5 w-3.5" />
          CV
        </a>

        <button
          type="button"
          title="Notifications"
          aria-label="Notifications"
          onClick={() => setIsNotificationsOpen((open) => !open)}
          className={`flex h-full w-8 items-center justify-center hover:bg-[#3A3A3C] ${isNotificationsOpen ? 'bg-[#3A3A3C]' : ''}`}
        >
          <Bell className="h-3.5 w-3.5" />
        </button>
      </div>

      {isNotificationsOpen && (
        <>
          {/* Voile invisible : un clic en dehors de la fenêtre de notifications la ferme */}
          <div className="fixed inset-0" onClick={() => setIsNotificationsOpen(false)} />
          <div className="absolute bottom-7 right-2 w-72 rounded-lg border border-[#48484A] bg-[#2C2C2E] p-3 shadow-2xl">
            <p className="text-[13px] font-semibold text-white">Thanks for visiting 👋</p>
            <p className="mt-1 text-[12px] leading-relaxed">
              I would welcome the opportunity to contribute to your next project.
            </p>
            <div className="mt-3 flex gap-2">
              <button type="button" onClick={() => openFileAndClose('contact-md')} className="rounded bg-[#0A84FF] px-3 py-1 text-white hover:brightness-110">
                Contact me
              </button>
              <a href={CV_URL} download className="rounded bg-[#3A3A3C] px-3 py-1 text-white hover:bg-[#48484A]">
                Download CV
              </a>
            </div>
          </div>
        </>
      )}
    </footer>
  )
}

export default StatusBar
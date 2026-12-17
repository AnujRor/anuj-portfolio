import { useEffect, useState } from 'react'
import { WHATSAPP_NUMBER } from '../config'

// Small floating "Chat on WhatsApp" button, bottom-right. Most clients in India and the UAE
// reply faster on WhatsApp than by email. Hidden when no number is set in config.js.
const MESSAGE = "Hi Anuj, I saw your portfolio and I'd like to talk about a project."

function WhatsAppIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.42.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35zM12.05 21.5h-.01a9.4 9.4 0 0 1-4.79-1.31l-.34-.2-3.56.93.95-3.47-.22-.36a9.38 9.38 0 0 1-1.44-5.01C2.64 6.9 6.86 2.69 12.06 2.69c2.52 0 4.88.98 6.66 2.76a9.35 9.35 0 0 1 2.75 6.66c0 5.2-4.23 9.39-9.42 9.39zm8.02-17.41A11.27 11.27 0 0 0 12.05.77C5.8.77.71 5.85.71 12.1c0 2 .52 3.95 1.52 5.67L.62 23.65l6.01-1.58a11.3 11.3 0 0 0 5.41 1.38h.01c6.25 0 11.34-5.09 11.34-11.34 0-3.03-1.18-5.88-3.32-8.02z" />
    </svg>
  )
}

export default function WhatsAppButton() {
  // appear after the visitor has scrolled a little, so it never covers the hero on load
  const [show, setShow] = useState(false)
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 300)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (!WHATSAPP_NUMBER) return null
  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(MESSAGE)}`

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Anuj on WhatsApp"
      className={`fixed bottom-5 right-5 z-[65] inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0a0a0a]/90 pl-3 pr-4 py-2.5 text-sm font-medium text-white hover:border-white/40 transition-all duration-300 ${
        show ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3 pointer-events-none'
      }`}
    >
      <WhatsAppIcon className="w-5 h-5 text-[#25D366]" />
      <span className="hidden sm:inline">Chat on WhatsApp</span>
    </a>
  )
}

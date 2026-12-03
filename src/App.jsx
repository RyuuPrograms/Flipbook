import { lazy, Suspense, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { BookOpen, Compass, Maximize, Minimize } from 'lucide-react'
import Book from './Book'
const Scene = lazy(() => import('./Scene'))

export default function App() {
  const [view, setView] = useState('hero')
  const [start, setStart] = useState(0)
  const [fs, setFs] = useState(false)
  const toggleFs = () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.()
  useEffect(() => {
    const sync = () => setFs(!!document.fullscreenElement)
    const key = e => { if (e.key === 'f' || e.key === 'F') toggleFs() }
    document.addEventListener('fullscreenchange', sync)
    window.addEventListener('keydown', key)
    return () => { document.removeEventListener('fullscreenchange', sync); window.removeEventListener('keydown', key) }
  }, [])
  const open = s => { setStart(s); setView('book') }
  return (
    <div className="relative w-full h-full overflow-hidden">
      <div className="absolute inset-0"><Suspense fallback={null}><Scene /></Suspense></div>
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at 50% 40%,transparent 30%,#02040c 95%)' }} />
      {document.fullscreenEnabled && (
        <button onClick={toggleFs} aria-label="Toggle fullscreen" title="Fullscreen (F)"
          className="absolute top-4 right-4 z-20 p-2 rounded-full border border-[#d4a84b88] bg-black/40 hover:bg-[#d4a84b33] transition">
          {fs ? <Minimize className="text-[#f3d98a]" /> : <Maximize className="text-[#f3d98a]" />}
        </button>
      )}
      <AnimatePresence mode="wait">
        {view === 'hero' ? (
          <motion.main key="hero" exit={{ opacity: 0, scale: 1.1 }} transition={{ duration: .8 }}
            className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6 gap-6">
            <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.4 }}
              className="font-title gold-text text-5xl md:text-8xl tracking-widest" style={{ textShadow: '0 0 40px #d4a84b55' }}>
              PINTADOS FESTIVAL
            </motion.h1>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .8, duration: 1.2 }} className="text-xl md:text-3xl italic text-[#e8cf8a]">
              The Living Heritage of Tacloban City
            </motion.p>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: .8 }} transition={{ delay: 1.2, duration: 1.2 }} className="font-title tracking-[.25em] text-xs md:text-sm">
              WHERE HISTORY, ART, AND TRADITION COME ALIVE
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.6 }} className="flex flex-wrap gap-4 justify-center mt-4">
              <button onClick={() => open(0)} className="flex items-center gap-2 px-7 py-3 font-title tracking-widest bg-gradient-to-b from-[#f3d98a] to-[#b8862e] text-[#2a1108] rounded-sm hover:scale-105 transition">
                <BookOpen size={18} /> Open the Book
              </button>
              <button onClick={() => open(1)} className="flex items-center gap-2 px-7 py-3 font-title tracking-widest border border-[#d4a84b] hover:bg-[#d4a84b22] rounded-sm transition">
                <Compass size={18} /> Explore the Festival
              </button>
            </motion.div>
          </motion.main>
        ) : (
          <motion.div key="book" className="relative z-10 h-full" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <Book start={start} full={fs} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

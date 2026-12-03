import { forwardRef, useEffect, useRef, useState } from 'react'
import HTMLFlipBook from 'react-pageflip'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { pages } from './pages'

const Sun = ({ size = 120 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" fill="none" stroke="#d4a84b" strokeWidth="2">
    <circle cx="50" cy="50" r="14" /><circle cx="50" cy="50" r="22" strokeDasharray="3 4" />
    {Array.from({ length: 16 }).map((_, i) => (
      <line key={i} x1="50" y1="14" x2="50" y2="2" transform={`rotate(${i * 22.5} 50 50)`} />
    ))}
  </svg>
)

const Leaf = forwardRef(({ children, className = '' }, ref) => (
  <div ref={ref} className={className} style={{ overflow: 'hidden' }}>{children}</div>
))

const Cover = forwardRef(({ back, src }, ref) => {
  const [ok, setOk] = useState(!!src) // no PNG found -> fall back to the gold leather design
  return (
    <Leaf ref={ref} className="cover">
      {ok ? (
        <img src={src} alt={back ? 'Back cover' : 'Front cover'} draggable={false} onError={() => setOk(false)}
          className="absolute inset-0 w-full h-full object-cover" />
      ) : (
        <div className="absolute inset-4 border-2 border-[#d4a84b] flex flex-col items-center justify-center gap-5 text-center p-6">
          <div className="tribal w-full" />
          <Sun />
          {back ? <p className="font-title gold-text text-xl">Mabuhay ang Pintados</p> : <>
            <h1 className="font-title gold-text text-4xl md:text-5xl leading-tight">PINTADOS<br />FESTIVAL</h1>
            <p className="italic text-[#e8cf8a]">The Living Heritage of Tacloban City</p></>}
          <div className="tribal w-full" />
        </div>
      )}
    </Leaf>
  )
})

// Each page is just your PNG, full page: public/images/page-02.png ... page-06.png
const Content = forwardRef(({ p, n }, ref) => {
  const [ok, setOk] = useState(true) // if a PNG is missing, show a blank parchment page with the sun emblem
  const src = `/images/page-${String(n).padStart(2, '0')}.png`
  return (
    <Leaf ref={ref} className="page">
      {ok ? (
        <img src={src} alt={p.t} draggable={false} onError={() => setOk(false)} className="absolute inset-0 w-full h-full object-cover" />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center opacity-70"><Sun size={90} /></div>
      )}
    </Leaf>
  )
})

// Size the book to the real viewport so it is always fully visible and centered (page ratio 3:4)
function calc(full) {
  const vw = innerWidth, vh = innerHeight, portrait = vw < 700
  let h = vh * (full ? 0.92 : 0.8), w = h * 0.75
  const maxW = portrait ? vw * 0.94 : (vw * 0.88) / 2
  if (w > maxW) { w = maxW; h = w / 0.75 }
  w = Math.floor(w); h = Math.floor(h)
  return { h, bw: portrait ? w : w * 2 }
}

export default function Book({ start = 0, full = false }) {
  const book = useRef()
  const [dim, setDim] = useState(() => calc(full))
  useEffect(() => {
    const f = () => setDim(calc(full))
    f()
    window.addEventListener('resize', f)
    const t = setTimeout(f, 150)
    return () => { window.removeEventListener('resize', f); clearTimeout(t) }
  }, [full])
  const mx = useSpring(useMotionValue(0), { stiffness: 60, damping: 15 })
  const my = useSpring(useMotionValue(0), { stiffness: 60, damping: 15 })
  const onMove = e => {
    mx.set(((e.clientX / innerWidth) - .5) * 4)
    my.set(((e.clientY / innerHeight) - .5) * -3)
  }
  return (
    <div className="relative w-full h-full flex items-center justify-center" onMouseMove={onMove} style={{ perspective: 2800 }}>
      <motion.div
        initial={{ opacity: 0, scale: .7, rotateX: 25 }} animate={{ opacity: 1, scale: 1, rotateX: 0 }}
        transition={{ duration: 1.6, ease: [.2, .8, .2, 1] }}
        style={{ rotateY: mx, rotateX: my, width: dim.bw, height: dim.h, transformStyle: 'preserve-3d' }}
        className="stDropShadow"
      >
        <HTMLFlipBook
          ref={book} width={550} height={733} size="stretch" minWidth={200} maxWidth={2400} minHeight={300} maxHeight={2400}
          showCover drawShadow maxShadowOpacity={0.6} flippingTime={1000} usePortrait mobileScrollSupport
          startPage={start} style={{ margin: '0 auto' }}
        >
          <Cover src="/images/page-01.png" />
          {pages.map((p, i) => <Content key={i} p={p} n={i + 2} />)}
        </HTMLFlipBook>
      </motion.div>
      {[['left-2', ChevronLeft, 'flipPrev'], ['right-2', ChevronRight, 'flipNext']].map(([pos, Icon, fn]) => (
        <button key={fn} aria-label={fn} onClick={() => book.current.pageFlip()[fn]()}
          className={`absolute ${pos} top-1/2 -translate-y-1/2 p-2 rounded-full border border-[#d4a84b88] bg-black/40 hover:bg-[#d4a84b33] transition`}>
          <Icon className="text-[#f3d98a]" />
        </button>
      ))}
    </div>
  )
}

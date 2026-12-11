import { useEffect, useMemo, useRef, useState } from 'react'
import { StoreProvider, useStore, Ed, Photo } from './store'
import { MusicProvider, Player, useMusic, toUri } from './music'
import {
  Defs, RooftopScene, SwingScene, StarsScene, QuietScene, SunflowerScene, HeartsScene, FinalScene,
  AdorePanel, Sunflower, Cassette, KitBar, RamenBowl, MonkSticker, PhotoPlaceholder,
} from './art'

function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add('in')), { threshold: 0.15 })
    const scan = () => document.querySelectorAll('.reveal:not(.in)').forEach((n) => io.observe(n))
    scan()
    const mo = new MutationObserver(scan)
    mo.observe(document.body, { childList: true, subtree: true })
    return () => { io.disconnect(); mo.disconnect() }
  }, [])
}

function Floaters() {
  const items = useMemo(() => Array.from({ length: 16 }).map((_, i) => ({
    l: (i * 53) % 100, d: 10 + (i * 7) % 12, de: (i * 1.3) % 9, s: 8 + (i * 5) % 14, c: ['✦', '♡', '✧', '·'][i % 4],
  })), [])
  return (
    <div className="floaters" aria-hidden="true">
      {items.map((it, i) => <span key={i} style={{ left: it.l + '%', animationDuration: it.d + 's', animationDelay: -it.de + 's', fontSize: it.s }}>{it.c}</span>)}
    </div>
  )
}

function Panel({ children, className = '', tilt = 0 }) {
  return <div className={'panel reveal ' + className} style={{ '--tilt': tilt + 'deg' }}>{children}</div>
}

function Intro({ onOpen, opening }) {
  const { get } = useStore()
  return (
    <section className={'intro ' + (opening ? 'opening' : '')}>
      <Floaters />
      <div className="intro-art"><RooftopScene id="rt-intro" /></div>
      <div className="intro-text">
        <h1 className="comic-title"><Ed id="hero.title" /></h1>
        <p className="hand"><Ed id="hero.sub" /></p>
        <button className="cta" onClick={onOpen}><Ed id="hero.button" /></button>
        <p className="hint"><Ed id="hero.hint" /></p>
      </div>
    </section>
  )
}

function Adore() {
  return (
    <section className="sec adore" id="adore">
      <h2 className="comic-title sm"><Ed id="adore.title" /></h2>
      <p className="hand sub"><Ed id="adore.sub" /></p>
      <div className="grid">
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <Panel key={n} tilt={[-1.2, 0.9, -0.6, 1.1, -0.9, 0.7][n - 1]}>
            <div className="art"><AdorePanel n={n} id={'ad' + n} /><span className="bang"><Ed id={`adore.${n}.b`} /></span></div>
            <h3><Ed id={`adore.${n}.h`} /></h3>
            <p><Ed id={`adore.${n}.t`} /></p>
          </Panel>
        ))}
      </div>
      <div className="strip reveal">
        <div><SwingScene id="sw1" /></div>
        <div><StarsScene id="st1" /></div>
        <div><QuietScene id="qt1" /></div>
      </div>
    </section>
  )
}

function Scrapbook() {
  const m = useMusic()
  const [tilted, setTilted] = useState({})
  const [cass, setCass] = useState(false)
  const rots = [-4, 3, -2, 4, -3, 2, -5, 3, -2, 1]
  return (
    <section className="sec scrap" id="scrapbook">
      <h2 className="comic-title sm"><Ed id="scrap.title" /></h2>
      <button className={'scrap-cassette reveal ' + (cass ? 'found' : '')} onClick={() => { setCass(true); m.switchTo('brabus') }} aria-label="A little cassette. Play Brabus">
        <Cassette size={110} />
        <span><Ed id="scrap.cassette" /></span>
        <small>tap to play Brabus</small>
      </button>
      <div className="polaroids">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
          <figure key={n} className={'polaroid reveal ' + (n === 10 ? 'wide' : '')}
            style={{ '--r': rots[n - 1] + 'deg', transform: tilted[n] ? 'rotate(0deg) scale(1.04)' : undefined }}
            onClick={(e) => { if (!e.target.closest('label')) setTilted((t) => ({ ...t, [n]: !t[n] })) }}>
            <span className="tape" />
            <Photo id={`photo.${n}`} fallback={<PhotoPlaceholder n={n} />} alt={`memory ${n}`} />
            <figcaption><Ed id={`scrap.${n}`} /></figcaption>
          </figure>
        ))}
      </div>
      <div className="strip reveal two">
        <div><SunflowerScene id="sf1" /></div>
        <div><HeartsScene id="ht1" /></div>
      </div>
    </section>
  )
}

const SUN_POS = [[3, 26], [21, 6], [40, 30], [59, 8], [77, 28]]
function Universe() {
  const m = useMusic()
  const { get } = useStore()
  const [open, setOpen] = useState(null)
  const [broken, setBroken] = useState(false)
  const [ramen, setRamen] = useState(false)
  const [conf, setConf] = useState([])
  const burst = () => setConf(Array.from({ length: 14 }).map((_, i) => ({ i, x: (i * 37) % 100, c: ['♡', '✦', '✧'][i % 3] })))
  useEffect(() => { if (conf.length) { const t = setTimeout(() => setConf([]), 1800); return () => clearTimeout(t) } }, [conf])
  const tap = (n) => {
    setOpen(n)
    if (n === 3) m.switchTo('sharmeeli')
  }
  return (
    <section className="sec uni" id="universe">
      <h2 className="comic-title sm"><Ed id="uni.title" /></h2>
      <p className="hand sub"><Ed id="uni.sub" /></p>

      <Panel className="garden">
        <h3><Ed id="uni.sun.title" /> <small className="chip"><Ed id="uni.sun.hint" /></small></h3>
        <div className="field">
          {SUN_POS.map(([x, y], i) => (
            <button key={i} className={'sf ' + (open === i + 1 ? 'open' : '')} style={{ left: x + '%', top: y + '%', animationDelay: i * 0.4 + 's' }} onClick={() => tap(i + 1)} aria-label={`Sunflower ${i + 1}`}>
              <Sunflower size={78} wiggle note={i === 2} />
            </button>
          ))}
          <div className="grass" />
        </div>
        <div className="msg" aria-live="polite">
          {open ? (
            <>
              <Ed id={`uni.sun.${open}`} />
              {open === 3 && <div className="small"><Ed id="uni.sun.song" /></div>}
            </>
          ) : <span className="faint">...</span>}
        </div>
      </Panel>

      <div className="two-up">
        <Panel className="kit">
          <h3><Ed id="uni.kit.title" /> <small className="chip"><Ed id="uni.kit.hint" /></small></h3>
          <button className="bare" onClick={() => { setBroken(true); burst() }} aria-label="Snap the KitKat"><KitBar broken={broken} /></button>
          <div className={'msg ' + (broken ? 'show' : '')}>{broken ? <Ed id="uni.kit.msg" /> : <span className="faint">...</span>}</div>
          {broken && <button className="mini" onClick={() => setBroken(false)}>wrap it back up</button>}
          {!!conf.length && <div className="confetti" aria-hidden="true">{conf.map((c) => <span key={c.i} style={{ left: c.x + '%', animationDelay: c.i * 0.05 + 's' }}>{c.c}</span>)}</div>}
        </Panel>
        <Panel className="ramen">
          <h3><Ed id="uni.ramen.title" /> <small className="chip"><Ed id="uni.ramen.hint" /></small></h3>
          <button className="bare" onClick={() => setRamen(!ramen)} aria-label="Tap the ramen"><RamenBowl lifted={ramen} /></button>
          <div className={'msg ' + (ramen ? 'show' : '')}>{ramen ? <Ed id="uni.ramen.msg" /> : <span className="faint">...</span>}</div>
        </Panel>
      </div>

      <Panel className="monk">
        <div className="sticker"><MonkSticker /></div>
        <div>
          <h3><Ed id="uni.monk.title" /></h3>
          <p><Ed id="uni.monk.cap" /></p>
        </div>
      </Panel>
    </section>
  )
}

function Letter() {
  return (
    <section className="sec letter-sec" id="letter">
      <div className="paper reveal">
        <h2 className="script"><Ed id="letter.title" /></h2>
        <div className="letter-body">
          <Ed id="letter.body" as="div" className="letter-text" />
        </div>
      </div>
    </section>
  )
}

function Final() {
  return (
    <section className="sec final" id="final">
      <div className="final-art reveal"><FinalScene id="fin" /></div>
      <div className="final-text reveal">
        <p className="f3"><Ed id="final.3" as="span" /></p>
        <p className="sig"><Ed id="final.sig" /></p>
      </div>
    </section>
  )
}

function EditBar() {
  const s = useStore()
  const [uri, setUri] = useState('')
  if (!s.canEdit) return null
  const setLink = (key, v) => { const u = toUri(v); if (u || v === '') s.set(key, u) ; else alert('That does not look like a Spotify track link.') }
  return (
    <div className="editbar">
      <label><input type="checkbox" checked={s.editing} onChange={(e) => s.setEditing(e.target.checked)} /> edit mode</label>
      {s.editing && (
        <>
          <span className="eb-row">Na Ho Tum <input placeholder="spotify track link" defaultValue={s.get('music.main.uri')} onBlur={(e) => setLink('music.main.uri', e.target.value)} /></span>
          <span className="eb-row">Brabus <input placeholder="spotify track link" defaultValue={s.get('music.brabus.uri')} onBlur={(e) => setLink('music.brabus.uri', e.target.value)} /></span>
          <span className="eb-row">Sharmeeli <input placeholder="spotify track link" defaultValue={s.get('music.sharmeeli.uri')} onBlur={(e) => setLink('music.sharmeeli.uri', e.target.value)} /></span>
          <button onClick={s.exportJson}>export</button>
          <button onClick={() => confirm('Reset all edits?') && s.reset()}>reset</button>
          <small>reload after changing links</small>
        </>
      )}
    </div>
  )
}

function FallingSunflowers() {
  const [bloom, setBloom] = useState(null)
  const flowers = useMemo(() => Array.from({ length: 6 }).map((_, i) => ({
    left: 8 + ((i * 31) % 84),
    delay: -(i * 3.9) % 24,
    duration: 24 + (i * 3) % 8,
    size: 38 + (i * 6) % 24,
  })), [])
  useEffect(() => {
    if (!bloom) return
    const timer = setTimeout(() => setBloom(null), 1000)
    return () => clearTimeout(timer)
  }, [bloom])
  return (
    <div className="falling-sunflowers" aria-label="Falling sunflowers">
      {flowers.map((flower, i) => (
        <button
          key={i}
          className="falling-sunflower"
          style={{ left: `${flower.left}%`, animationDuration: `${flower.duration}s`, animationDelay: `${flower.delay}s` }}
          onClick={(e) => {
            const r = e.currentTarget.getBoundingClientRect()
            setBloom({ x: r.left + r.width / 2, y: r.top + r.height / 2, i })
          }}
          aria-label="Bloom this sunflower"
        >
          <Sunflower size={flower.size} />
        </button>
      ))}
      {bloom && (
        <button
          className="sunflower-love-bloom"
          style={{ left: `${bloom.x}px`, top: `${bloom.y}px` }}
          onClick={() => setBloom(null)}
          aria-label="Close sunflower message"
        >
          i love you manshu
          <span>♥</span>
        </button>
      )}
    </div>
  )
}

function Site() {
  const m = useMusic()
  const [phase, setPhase] = useState('loading')
  useReveal()
  useEffect(() => { const t = setTimeout(() => setPhase('intro'), 1400); return () => clearTimeout(t) }, [])
  const open = () => {
    m.start()
    setPhase('opening')
    setTimeout(() => { setPhase('open'); window.scrollTo({ top: 0 }) }, 1100)
  }
  return (
    <>
      <Defs />
      <EditBar />
      {phase === 'loading' && (
        <div className="loader"><div className="web-spin" /><p className="hand">spinning something up...</p></div>
      )}
      {(phase === 'intro' || phase === 'opening') && <Intro onOpen={open} opening={phase === 'opening'} />}
      {phase === 'open' && (
        <main className="book">
          <FallingSunflowers />
          <Floaters />
          <Adore />
          <Scrapbook />
          <Universe />
          <Letter />
          <Final />
          <footer>made with love, one little detail at a time</footer>
        </main>
      )}
      <Player />
    </>
  )
}

export default function App() {
  return (
    <StoreProvider>
      <MusicProvider>
        <Site />
      </MusicProvider>
    </StoreProvider>
  )
}

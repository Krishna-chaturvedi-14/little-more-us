import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react'
import { useStore } from './store'

const STARTS = { main: 12, brabus: 14, sharmeeli: 0 }
const FILES = {
  main: 'na%20ho%20tum.mp3',
  brabus: 'brabus.mp3',
  sharmeeli: 'sharmeeli.mp3',
}

const MusicCtx = createContext(null)
export const useMusic = () => useContext(MusicCtx)

const TRACKS = {
  main: { uriKey: 'music.main.uri', titleKey: 'music.title', search: 'Na Ho Tum' },
  brabus: { uriKey: 'music.brabus.uri', titleKey: 'music.title.brabus', search: 'Brabus Parmish Verma' },
  sharmeeli: { uriKey: 'music.sharmeeli.uri', titleKey: 'music.title.sharmeeli', search: 'Sharmeeli Frappe Ash' },
}

export const toUri = (v) => {
  if (!v) return ''
  const m = String(v).match(/spotify[:/]+(?:track[:/]+)?([A-Za-z0-9]{22})/) || String(v).match(/track\/([A-Za-z0-9]{22})/)
  return m ? `spotify:track:${m[1]}` : ''
}
export const webLink = (uri, search) =>
  uri ? `https://open.spotify.com/track/${uri.split(':').pop()}` : `https://open.spotify.com/search/${encodeURIComponent(search)}`

export function MusicProvider({ children }) {
  const { get } = useStore()
  const audio = useRef(null)
  const [current, setCurrent] = useState('main')
  const [playing, setPlaying] = useState(false)
  const [ready, setReady] = useState(false)
  const [started, setStarted] = useState(false)
  const [failed, setFailed] = useState(false)
  const [toast, setToast] = useState('')
  const currentRef = useRef('main')

  useEffect(() => {
    const el = new Audio(`${import.meta.env.BASE_URL}${FILES.main}`)
    el.preload = 'auto'
    el.addEventListener('loadedmetadata', () => setReady(true))
    el.addEventListener('play', () => setPlaying(true))
    el.addEventListener('pause', () => setPlaying(false))
    el.addEventListener('ended', () => setPlaying(false))
    el.addEventListener('error', () => setFailed(true))
    audio.current = el
    return () => { el.pause(); el.removeAttribute('src'); el.load() }
  }, [])

  const playLocal = useCallback((key) => {
    const el = audio.current
    if (!el) return
    const start = STARTS[key]
    if (el.currentTime === 0 && start > 0) el.currentTime = start
    el.play().catch(() => setFailed(true))
  }, [])

  const loadTrack = useCallback((key) => {
    const el = audio.current
    if (!el) return
    const file = FILES[key]
    const expected = `${import.meta.env.BASE_URL}${file}`
    const start = STARTS[key]

    if (el.getAttribute('src') !== expected) {
      el.src = expected
      el.load()
      el.addEventListener('canplay', () => {
        el.currentTime = start
        el.play().catch(() => setFailed(true))
      }, { once: true })
    } else {
      playLocal(key)
    }
  }, [playLocal])

  const say = (m) => { setToast(m); setTimeout(() => setToast(''), 3200) }

  const start = useCallback(() => {
    setStarted(true)
    loadTrack('main')
  }, [loadTrack])

  const toggle = useCallback(() => {
    const el = audio.current
    if (!el) return
    if (el.paused) playLocal(currentRef.current)
    else el.pause()
  }, [playLocal])

  const switchTo = useCallback((key) => {
    if (!FILES[key]) return false
    if (currentRef.current === key) {
      toggle()
      return true
    }
    currentRef.current = key
    setCurrent(key)
    loadTrack(key)
    return true
  }, [loadTrack, toggle])

  const backToMain = useCallback(() => switchTo('main'), [switchTo])

  const value = { current, playing, ready, started, failed, start, toggle, switchTo, backToMain, toast, say, TRACKS }
  return (
    <MusicCtx.Provider value={value}>
      {children}
    </MusicCtx.Provider>
  )
}

export function Player() {
  const m = useMusic()
  const { get } = useStore()
  const [open, setOpen] = useState(false)
  const key = m.current
  const title = get(m.TRACKS[key].titleKey)
  if (!m.started) return null
  return (
    <div className={'player ' + (m.playing ? 'is-playing' : '')}>
      <div className="player-row">
        <div className={'vinyl ' + (m.playing ? 'spin' : '')} aria-hidden="true"><i /></div>
        <div className="player-meta" onClick={() => setOpen(!open)}>
          <b>{title}</b>
          <span className="eq" aria-hidden="true">{[0, 1, 2, 3].map((i) => <i key={i} style={{ animationDelay: `${i * 0.18}s` }} />)}</span>
        </div>
        <button className="pbtn" onClick={m.toggle} aria-label={m.playing ? 'Pause' : 'Play'}>{m.playing ? '❚❚' : '▶'}</button>
        <button className="pbtn" onClick={m.toggle} aria-label={m.playing ? 'Mute (pauses the song)' : 'Unmute'} title="Mute">{m.playing ? '🔊' : '🔇'}</button>
        <button className="pbtn" onClick={() => setOpen(!open)} aria-label="More">{open ? '✕' : '♪'}</button>
      </div>
      {open && (
        <div className="player-more">
          {key !== 'main' && <button className="back" onClick={m.backToMain}>↩ back to Na Ho Tum</button>}
          <small>
            {key === 'main' ? 'Playing from the MP3, starting at 00:12.' : key === 'brabus' ? 'Playing from the MP3, starting at 00:14.' : 'Playing from the MP3.'}
          </small>
        </div>
      )}
      {m.toast && <div className="toast">{m.toast}</div>}
    </div>
  )
}

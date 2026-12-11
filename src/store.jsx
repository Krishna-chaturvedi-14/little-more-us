import { createContext, useContext, useEffect, useState, useCallback } from 'react'
import { DEFAULTS } from './content'

const Ctx = createContext(null)
const KEY = 'alittlemoreus:v1'

export function StoreProvider({ children }) {
  const [over, setOver] = useState(() => {
    try { return JSON.parse(localStorage.getItem(KEY) || '{}') } catch { return {} }
  })
  const [editing, setEditing] = useState(false)
  const canEdit = /[?&#]edit/.test(window.location.search + window.location.hash)

  // overrides.json (exported from edit mode and placed in /public) ships edits with the site.
  useEffect(() => {
    fetch('overrides.json', { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : {}))
      .then((j) => setOver((o) => ({ ...j, ...o })))
      .catch(() => {})
  }, [])

  const persist = (next) => {
    try { localStorage.setItem(KEY, JSON.stringify(next)) } catch (e) { console.warn('could not save', e) }
  }
  const set = useCallback((id, val) => {
    setOver((o) => {
      const next = { ...o, [id]: val }
      persist(next)
      return next
    })
  }, [])
  const get = useCallback((id) => (over[id] !== undefined ? over[id] : DEFAULTS[id]), [over])
  const reset = () => { try { localStorage.removeItem(KEY) } catch {} setOver({}) }
  const exportJson = () => {
    const blob = new Blob([JSON.stringify(over, null, 2)], { type: 'application/json' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = 'overrides.json'
    a.click()
  }

  return (
    <Ctx.Provider value={{ get, set, editing, setEditing, canEdit, reset, exportJson }}>
      {children}
    </Ctx.Provider>
  )
}
export const useStore = () => useContext(Ctx)

// Editable text. Type directly on the page when edit mode is on.
export function Ed({ id, as: T = 'span', className }) {
  const { get, set, editing } = useStore()
  return (
    <T
      className={className}
      contentEditable={editing}
      suppressContentEditableWarning
      spellCheck={false}
      onBlur={(e) => editing && set(id, e.currentTarget.innerText)}
      style={editing ? { outline: '2px dashed #b0457f', outlineOffset: 3, cursor: 'text' } : undefined}
    >
      {get(id)}
    </T>
  )
}

function resize(file, max = 800) {
  return new Promise((res, rej) => {
    const img = new Image()
    const url = URL.createObjectURL(file)
    img.onload = () => {
      const k = Math.min(1, max / Math.max(img.width, img.height))
      const c = document.createElement('canvas')
      c.width = Math.round(img.width * k)
      c.height = Math.round(img.height * k)
      c.getContext('2d').drawImage(img, 0, 0, c.width, c.height)
      URL.revokeObjectURL(url)
      res(c.toDataURL('image/jpeg', 0.78))
    }
    img.onerror = rej
    img.src = url
  })
}

// Editable photo slot.
export function Photo({ id, fallback, alt = 'a memory' }) {
  const { get, set, editing } = useStore()
  const src = get(id)
  const pick = async (e) => {
    const f = e.target.files && e.target.files[0]
    if (f) set(id, await resize(f))
  }
  return (
    <label className="photo" onClick={(e) => { if (!editing) e.preventDefault() }}>
      {src ? <img src={src} alt={alt} /> : fallback}
      {editing && (
        <>
          <input type="file" accept="image/*" hidden onChange={pick} />
          <span className="photo-add">📷 {src ? 'change' : 'add'} photo</span>
        </>
      )}
    </label>
  )
}

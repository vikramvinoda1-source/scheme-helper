/*
 * What the app knows about this user, and the only file that writes to the device.
 *
 * Privacy rule: everything lives in memory and disappears when the page closes. It is saved on the
 * device only while "Remember on this device" is on. There is no other storage, no cookie, no server.
 */
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { FEATURES, options, schemes, type Answers, type Field } from './ai/recommend'
import { LANGUAGES, deviceLanguage, type Lang } from './languages'

export const STORAGE_KEY = 'scheme-helper'

interface UserData {
  consent: boolean
  answers: Partial<Answers>
  ticks: Record<string, string[]> // scheme id -> ids of the papers that are ready
  feedback: 'up' | 'down' | null
}
interface State extends UserData { lang: Lang; remember: boolean; justDeleted: boolean }

const EMPTY: UserData = { consent: false, answers: {}, ticks: {}, feedback: null }

/** Read saved data, keeping only values this version of the app knows. Broken data counts as none. */
function load(): State {
  const fresh: State = { ...EMPTY, lang: deviceLanguage(), remember: false, justDeleted: false }
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null') as Partial<State> | null
    if (!saved || typeof saved !== 'object') return fresh
    const answers: Partial<Answers> = {}
    for (const field of FEATURES) {
      const id = saved.answers?.[field]
      if (id && options[field].some((option) => option.id === id)) answers[field] = id
    }
    const ticks: Record<string, string[]> = {}
    for (const scheme of schemes) {
      const ids = saved.ticks?.[scheme.id]
      const known = Array.isArray(ids) ? scheme.documents.map((d) => d.id).filter((id) => ids.includes(id)) : []
      if (known.length) ticks[scheme.id] = known
    }
    return {
      consent: saved.consent === true, answers, ticks, remember: true, justDeleted: false,
      feedback: saved.feedback === 'up' || saved.feedback === 'down' ? saved.feedback : null,
      lang: LANGUAGES.find((l) => l.id === saved.lang)?.id ?? fresh.lang,
    }
  } catch {
    return fresh
  }
}

function erase() {
  try { localStorage.removeItem(STORAGE_KEY) } catch { /* the browser blocks storage, so nothing was saved */ }
}

function save({ consent, answers, ticks, feedback, lang }: State) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ consent, answers, ticks, feedback, lang })) } catch { /* storage is blocked or full */ }
}

function useStoreValue() {
  const [state, setState] = useState(load)

  // The whole storage rule in one line: saved while "Remember" is on, erased while it is off.
  useEffect(() => (state.remember ? save(state) : erase()), [state])

  // If the user deletes everything in another tab, forget it in this tab too.
  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if ((event.key === STORAGE_KEY || event.key === null) && event.newValue === null) {
        setState((s) => (s.remember ? { ...s, ...EMPTY, remember: false } : s))
      }
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  return useMemo(() => {
    const change = (part: Partial<State>) => setState((s) => ({ ...s, ...part, justDeleted: false }))
    return {
      ...state,
      /** All five answers, or null while some are missing. */
      complete: FEATURES.every((field) => state.answers[field]) ? (state.answers as Answers) : null,
      hasData: state.consent || state.feedback !== null || Object.values(state.ticks).some((ids) => ids.length > 0),
      agree: () => change({ consent: true }),
      setLang: (lang: Lang) => change({ lang }),
      setRemember: (remember: boolean) => change({ remember }),
      setFeedback: (feedback: 'up' | 'down') => change({ feedback }),
      answer: (field: Field, id: string) =>
        setState((s) => ({ ...s, answers: { ...s.answers, [field]: id }, justDeleted: false })),
      toggleTick: (schemeId: string, documentId: string) =>
        setState((s) => {
          const ids = s.ticks[schemeId] ?? []
          const next = ids.includes(documentId) ? ids.filter((id) => id !== documentId) : [...ids, documentId]
          return { ...s, ticks: { ...s.ticks, [schemeId]: next } }
        }),
      deleteAll: () => {
        erase()
        setState((s) => ({ ...s, ...EMPTY, remember: false, justDeleted: true }))
      },
    }
  }, [state])
}

const StoreContext = createContext<ReturnType<typeof useStoreValue> | null>(null)

export function StoreProvider({ children }: { children: ReactNode }) {
  return <StoreContext value={useStoreValue()}>{children}</StoreContext>
}

export function useStore() {
  const store = useContext(StoreContext)
  if (!store) throw new Error('useStore must be used inside StoreProvider')
  return store
}

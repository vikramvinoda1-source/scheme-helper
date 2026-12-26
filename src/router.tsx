/*
 * A very small router. Each screen has an address after the # sign, such as #/results.
 * This works on any web host and inside the Windows and Android apps, and the browser's own Back
 * button works. Answers are never put in the address, because addresses are kept in the history.
 */
import { useEffect, useSyncExternalStore } from 'react'

function subscribe(onChange: () => void) {
  window.addEventListener('hashchange', onChange)
  return () => window.removeEventListener('hashchange', onChange)
}

/** "#/questions/2" -> ["questions", "2"] */
export function useRoute(): string[] {
  const hash = useSyncExternalStore(subscribe, () => window.location.hash)
  return hash.replace(/^#\/?/, '').split('/').filter(Boolean)
}

export const go = (path: string) => { window.location.hash = `/${path}` }

/** Go somewhere without leaving a step behind in the history. */
export const replace = (path: string) => { window.location.replace(`#/${path}`) }

export function Redirect({ to }: { to: string }) {
  useEffect(() => replace(to), [to])
  return null
}

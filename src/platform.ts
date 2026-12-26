import { useEffect, useState } from 'react'

/** The Windows and Android apps are built with "--mode app" and open straight into the assistant. */
export const IS_APP = import.meta.env.MODE === 'app'

/**
 * True once a service worker is active. It only becomes active after ALL files of the app are stored
 * on the device, so from then on the app opens without internet. See the PWA part of vite.config.ts.
 */
export function useOfflineReady(): boolean {
  const [ready, setReady] = useState(false)
  useEffect(() => { void navigator.serviceWorker?.ready.then(() => setReady(true)) }, [])
  return ready
}

export type Device = 'windows' | 'android' | 'ios'

export function detectDevice(nav: Pick<Navigator, 'userAgent' | 'maxTouchPoints'> = navigator): Device | null {
  const agent = nav.userAgent
  if (/android/i.test(agent)) return 'android'
  if (/iphone|ipad|ipod/i.test(agent)) return 'ios'
  // An iPad says it is a Mac, but no Mac has a touch screen.
  if (/macintosh/i.test(agent) && nav.maxTouchPoints > 1) return 'ios'
  if (/windows/i.test(agent)) return 'windows'
  return null
}

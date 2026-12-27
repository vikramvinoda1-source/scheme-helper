/** Small pieces used on more than one screen. */
import { useEffect, useRef, type ReactNode } from 'react'
import { useText } from '../i18n'
import { LANGUAGES } from '../languages'
import { useStore } from '../store'
import { Icon } from './Icon'

// When the app opens, nothing is moved: the browser is already at the top of the page.
let firstScreen = true

/** A screen with one main heading. Moving to a new screen puts the keyboard and screen reader there. */
export function Screen({ title, back, children, wide }: {
  title: string; back?: { to: string; label: string }; children: ReactNode; wide?: boolean
}) {
  const { t } = useText()
  const heading = useRef<HTMLHeadingElement>(null)
  useEffect(() => { document.title = `${title} | ${t('app.name')}` }, [title])
  useEffect(() => {
    if (firstScreen) { firstScreen = false; return }
    heading.current?.focus({ preventScroll: true })
    window.scrollTo(0, 0)
  }, [])
  return (
    <div className={wide ? 'screen wide' : 'screen'}>
      {back && <a className="back" href={back.to}><Icon name="back" />{back.label}</a>}
      <h1 ref={heading} tabIndex={-1}>{title}</h1>
      {children}
    </div>
  )
}

export function Disclaimer() {
  return <p className="disclaimer">{useText().t('app.disclaimer')}</p>
}

/** A link to another website. It tells the user that it leaves the app. */
export function OutsideLink({ href, children, look }: { href: string; children: ReactNode; look?: 'button' | 'more' }) {
  const { t } = useText()
  return (
    <a className={look} href={href} target="_blank" rel="noopener noreferrer">
      {children} <span className="small">({t('app.opensInBrowser')})</span>
    </a>
  )
}

export function Contact({ label, value, type }: { label: string; value: string; type: string }) {
  return (
    <a className="contact" href={`${type === 'email' ? 'mailto' : 'tel'}:${value}`}>
      <Icon name={type === 'email' ? 'next' : 'phone'} />
      <span>{label}<strong>{value}</strong></span>
    </a>
  )
}

/** Each name is written in its own language, so people can find theirs. Nothing is reloaded. */
export function LanguageChoice({ label }: { label: string }) {
  const { lang, setLang } = useStore()
  return (
    <fieldset className="languages">
      <legend>{label}</legend>
      {LANGUAGES.map(({ id, name }) => (
        <button key={id} type="button" lang={id} className="choice" aria-pressed={lang === id} onClick={() => setLang(id)}>{name}</button>
      ))}
    </fieldset>
  )
}

export function RememberToggle() {
  const { t } = useText()
  const { remember, setRemember } = useStore()
  return (
    <div className="remember">
      <label className="tick">
        <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} aria-describedby="remember-hint" />
        <span>{t('remember.label')}</span>
      </label>
      <p id="remember-hint" className="small">{t('remember.hint')}</p>
    </div>
  )
}

export function Verified({ verified, date }: { verified: boolean; date: string }) {
  const text = useText()
  return <p className="small">{verified && date ? text.t('app.lastVerified', { date: text.date(date) }) : text.t('app.notVerified')}</p>
}

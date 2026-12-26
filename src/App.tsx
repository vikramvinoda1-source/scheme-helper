/** Chooses the screen for the current address, with the header and footer around it. */
import { useEffect } from 'react'
import { schemes } from './ai/recommend'
import { Icon } from './components/Icon'
import { LanguageChoice } from './components/parts'
import { useText } from './i18n'
import { IS_APP, useOfflineReady } from './platform'
import { Redirect, replace, useRoute } from './router'
import { About } from './screens/About'
import { Feedback } from './screens/Feedback'
import { Help } from './screens/Help'
import { Home } from './screens/Home'
import { HowItWorks } from './screens/HowItWorks'
import { Pathways } from './screens/Pathways'
import { Questions } from './screens/Questions'
import { Results } from './screens/Results'
import { SchemeDetails } from './screens/SchemeDetails'
import { Welcome } from './screens/Welcome'
import { useStore } from './store'

function CurrentScreen() {
  const [page = '', part = ''] = useRoute()
  const { consent, complete } = useStore()
  switch (page) {
    case '': return IS_APP ? <Welcome /> : <Home />
    case 'start': return <Welcome />
    // The two guards below keep the promise "no question before consent", also for a typed address.
    case 'questions': return consent ? <Questions key={part} number={Number(part)} /> : <Redirect to="start" />
    case 'results':
      if (!consent) return <Redirect to="start" />
      return complete ? <Results answers={complete} /> : <Redirect to="questions/1" />
    case 'scheme': return schemes.some((s) => s.id === part) ? <SchemeDetails key={part} id={part} /> : <Redirect to="" />
    case 'pathways': return <Pathways />
    case 'feedback': return <Feedback />
    case 'help': return <Help />
    case 'how': return <HowItWorks />
    case 'about': return <About />
    default: return <Redirect to="" />
  }
}

export function App() {
  const { t, lang } = useText()
  const { hasData, deleteAll } = useStore()
  const [page = ''] = useRoute()
  const offlineReady = useOfflineReady()
  // Tells screen readers which voice to use, and the browser how to break lines.
  useEffect(() => { document.documentElement.lang = lang }, [lang])

  const skip = (event: React.MouseEvent) => {
    event.preventDefault() // the address after # belongs to the router, so we move the focus ourselves
    document.querySelector<HTMLElement>('main h1')?.focus()
  }
  return (
    <>
      <a className="skip-link" href="#main" onClick={skip}>{t('app.skipToContent')}</a>
      <header className={hasData ? 'with-delete' : undefined}>
        <a className="brand" href="#/">
          <img src={`${import.meta.env.BASE_URL}icon.svg`} alt="" width="44" height="44" />
          <span>{t('app.name')}<span className="small">{t('app.tag')}</span></span>
        </a>
        {hasData && (
          <button type="button" className="delete" onClick={() => { deleteAll(); replace('start') }}>
            <Icon name="bin" />{t('delete.button')}
          </button>
        )}
      </header>
      <main id="main" className={page === '' && !IS_APP ? 'full' : undefined}><CurrentScreen /></main>
      <footer>
        <nav aria-label={t('nav.label')}>
          {!IS_APP && <a href="#/">{t('nav.home')}</a>}
          <a href="#/how">{t('nav.how')}</a>
          <a href="#/help">{t('nav.help')}</a>
          <a href="#/about">{t('nav.about')}</a>
        </nav>
        {page !== '' && page !== 'start' && <LanguageChoice label={t('nav.language')} />}
        <p>{t('app.tag')}. {t('app.notGovernment')}</p>
        {offlineReady && <p>{t('app.offlineReady')}</p>}
      </footer>
    </>
  )
}

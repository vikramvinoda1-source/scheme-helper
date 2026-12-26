/** Language, privacy notice and consent. No question can appear before "I agree". */
import { useState } from 'react'
import { FEATURES } from '../ai/recommend'
import { Disclaimer, LanguageChoice, RememberToggle, Screen } from '../components/parts'
import { useText } from '../i18n'
import { go } from '../router'
import { useStore } from '../store'

export function Welcome() {
  const { t, many } = useText()
  const { consent, agree, answers, complete, justDeleted } = useStore()
  const [declined, setDeclined] = useState(false)

  const start = () => {
    agree()
    // Someone who comes back continues at the first question without an answer.
    const next = FEATURES.findIndex((field) => !answers[field])
    go(complete ? 'results' : `questions/${next + 1}`)
  }

  return (
    <Screen title={t('welcome.title')}>
      {justDeleted && <p className="notice good" role="status">{t('delete.done')}</p>}
      <LanguageChoice label={t('welcome.language')} />
      <p className="lead">{t('welcome.intro')}</p>
      <Disclaimer />

      <section className="card">
        <h2>{t('welcome.privacyTitle')}</h2>
        <ul>{many<string[]>('welcome.privacy').map((text) => <li key={text}>{text}</li>)}</ul>
        <RememberToggle />
      </section>

      <div className="actions">
        <button type="button" className="button" onClick={start}>{t(consent ? 'welcome.continue' : 'welcome.agree')}</button>
        {!consent && <button type="button" className="button second" onClick={() => setDeclined(true)}>{t('welcome.decline')}</button>}
      </div>
      <div role="status">{declined && !consent && <p className="notice">{t('welcome.declined')}</p>}</div>
    </Screen>
  )
}

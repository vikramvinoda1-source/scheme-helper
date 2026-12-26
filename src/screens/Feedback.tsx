/** Thumbs up or down. It is never sent anywhere. */
import { Icon } from '../components/Icon'
import { Screen } from '../components/parts'
import { useText } from '../i18n'
import { useStore } from '../store'

export function Feedback() {
  const { t } = useText()
  const { feedback, setFeedback, complete } = useStore()
  return (
    <Screen title={t('feedback.title')} back={complete ? { to: '#/results', label: t('nav.backToResults') } : { to: '#/', label: t('nav.back') }}>
      <div className="options">
        {(['up', 'down'] as const).map((choice) => (
          <button key={choice} type="button" className="choice" aria-pressed={feedback === choice} onClick={() => setFeedback(choice)}>
            <Icon name={choice} /><span>{t(`feedback.${choice}`)}</span>
          </button>
        ))}
      </div>
      <div role="status">{feedback && <p className="notice good">{t(feedback === 'up' ? 'feedback.thanksUp' : 'feedback.thanksDown')}</p>}</div>
      <p>{t('feedback.private')}</p>
      <div className="actions"><a className="button second" href="#/help">{t('results.help')}</a></div>
    </Screen>
  )
}

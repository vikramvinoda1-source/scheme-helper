/** One question per screen, like a chat. Tapping an answer goes to the next question. */
import { FEATURES, options } from '../ai/recommend'
import { Icon } from '../components/Icon'
import { Screen } from '../components/parts'
import { useText } from '../i18n'
import { Redirect, go } from '../router'
import { useStore } from '../store'

export function Questions({ number }: { number: number }) {
  const { t, option } = useText()
  const { answers, answer, complete } = useStore()
  const total = FEATURES.length
  const firstOpen = FEATURES.findIndex((field) => !answers[field]) // -1 when all are answered
  const field = FEATURES[number - 1]
  if (!field || (firstOpen >= 0 && number > firstOpen + 1)) return <Redirect to={`questions/${Math.max(firstOpen, 0) + 1}`} />

  const choose = (id: string) => {
    answer(field, id)
    // When all were already answered, the user is changing one answer, so go back to the results.
    go(complete || number === total ? 'results' : `questions/${number + 1}`)
  }
  const previous = FEATURES[number - 2]
  const back = number === 1 ? '#/start' : `#/questions/${number - 1}`

  return (
    <div className="chat">
      <div className="progress">
        <p id="progress-text">{t('questions.progress', { n: number, total })}</p>
        <progress value={number - 1} max={total} aria-labelledby="progress-text" />
      </div>
      {previous
        ? <p className="bubble me"><span className="small">{t('questions.youSaid')}</span> {option(previous, answers[previous]!).label}</p>
        : <p className="bubble">{t('questions.hello')}</p>}
      <Screen title={t(`questions.${field}`)}>
        {field === 'setting' && <p>{t('questions.optional')}</p>}
        <div className="options">
          {options[field].map(({ id }) => {
            const { label, hint } = option(field, id)
            const skip = id === 'unspecified'
            return (
              <button key={id} type="button" className={skip ? 'choice skip' : 'choice'} aria-pressed={answers[field] === id} onClick={() => choose(id)}>
                {(field === 'occupation' || field === 'need') && <Icon name={id} />}
                <span>{skip ? t('questions.skip') : label}{hint && <span className="small">{hint}</span>}</span>
              </button>
            )
          })}
        </div>
      </Screen>
      <a className="back" href={back}><Icon name="back" />{t('nav.back')}</a>
    </div>
  )
}

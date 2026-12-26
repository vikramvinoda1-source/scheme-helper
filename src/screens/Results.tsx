/** AI suggestions first, then schemes that only match the rules, always kept apart. */
import { FEATURES, recommend, type Answers, type Field, type Match } from '../ai/recommend'
import { Disclaimer, RememberToggle, Screen, Verified } from '../components/parts'
import { Icon } from '../components/Icon'
import { statusNote, useText } from '../i18n'

function SchemeCard({ match, answers, kind }: { match: Match; answers: Answers; kind: 'aiReason' | 'ruleReason' }) {
  const { t, list, scheme: getScheme } = useText()
  const scheme = getScheme(match.id)
  // The reason is built from the answers that really led here, never from a fixed sentence.
  const reasons = list(match.because.map((field) => t(`reasons.${field}.${answers[field]}`)))
  return (
    <li className="card scheme">
      <p className="area">{scheme.area}</p>
      <h3>{scheme.name}</h3>
      <p className="reason">{t(`results.${kind}`, { reasons })}</p>
      <p>{scheme.benefit}</p>
      {scheme.status.reviewAfter && <p className="notice">{statusNote(scheme)}</p>}
      <Verified verified={scheme.verified} date={scheme.lastVerified} />
      <a className="button" href={`#/scheme/${scheme.id}`} aria-label={t('results.details', { scheme: scheme.name })}>{t('results.detailsShort')}</a>
    </li>
  )
}

export function Results({ answers }: { answers: Answers }) {
  const { t, option } = useText()
  const { ai, alsoWorthChecking } = recommend(answers)
  const message = answers.need === 'housing' ? 'housing'
    : ai.length ? null
    : alsoWorthChecking.length ? 'ruleOnly' : 'none'
  const label = (field: Field) => option(field, answers[field]).label

  return (
    <Screen title={t('results.title')}>
      <Disclaimer />
      {message && <p className="notice">{t(`results.${message}`)}</p>}

      {ai.length > 0 && (
        <section>
          <h2>{t('results.suggested')}</h2>
          <p>{t('results.suggestedHint')}</p>
          <ol className="plain">{ai.map((m) => <SchemeCard key={m.id} match={m} answers={answers} kind="aiReason" />)}</ol>
        </section>
      )}
      {alsoWorthChecking.length > 0 && (
        <section>
          <h2>{t('results.also')}</h2>
          <p>{t('results.alsoHint')}</p>
          <ul className="plain">{alsoWorthChecking.map((m) => <SchemeCard key={m.id} match={m} answers={answers} kind="ruleReason" />)}</ul>
        </section>
      )}

      <section>
        <h2>{t('results.next')}</h2>
        <ul className="plain links">
          {(['help', 'pathways', 'how', 'feedback'] as const).map((page) => (
            <li key={page}><a href={`#/${page}`}><span>{t(`results.${page}`)}</span><Icon name="next" /></a></li>
          ))}
        </ul>
      </section>

      <section className="card">
        <h2>{t('results.yourAnswers')}</h2>
        <dl className="answers">
          {FEATURES.map((field, i) => (
            <div key={field}>
              <dt>{t(`questions.${field}`)}</dt>
              <dd>{label(field)}</dd>
              <a href={`#/questions/${i + 1}`} aria-label={`${t('results.change')}: ${t(`questions.${field}`)}`}>{t('results.change')}</a>
            </div>
          ))}
        </dl>
        <RememberToggle />
      </section>
    </Screen>
  )
}

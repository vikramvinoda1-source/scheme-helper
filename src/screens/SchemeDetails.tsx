/** Everything about one scheme. All facts come from data/schemes.json. */
import { Contact, OutsideLink, Screen, Verified } from '../components/parts'
import { statusNote, useText } from '../i18n'
import { useStore } from '../store'

export function SchemeDetails({ id }: { id: string }) {
  const { t, many, scheme: getScheme } = useText()
  const { ticks, toggleTick, complete } = useStore()
  const scheme = getScheme(id)
  const ready = ticks[id] ?? []

  return (
    <Screen title={scheme.name} back={complete ? { to: '#/results', label: t('nav.backToResults') } : { to: '#/', label: t('nav.back') }}>
      <p>{scheme.fullName}</p>
      <Verified verified={scheme.verified} date={scheme.lastVerified} />
      <p className="notice">{statusNote(scheme)}</p>

      <section className="card">
        <h2>{t('scheme.benefit')}</h2>
        <p>{scheme.benefit}</p>
        <h2>{t('scheme.who')}</h2>
        <p>{scheme.whoFor}</p>
      </section>

      <fieldset className="card">
        <legend><h2>{t('scheme.documents')}</h2></legend>
        <p>{t('scheme.documentsHint')} <strong role="status">{t('scheme.documentsCount', { done: ready.length, total: scheme.documents.length })}</strong></p>
        {scheme.documents.map((document) => (
          <label key={document.id} className="tick">
            <input type="checkbox" checked={ready.includes(document.id)} onChange={() => toggleTick(id, document.id)} />
            <span>{document.text}</span>
          </label>
        ))}
      </fieldset>

      <section>
        <h2>{t('scheme.conditions')}</h2>
        <ul>{scheme.conditions.map((c) => <li key={c.text}>{c.text}</li>)}</ul>
        <h2>{t('scheme.exclusions')}</h2>
        <ul>{scheme.exclusions.map((e) => <li key={e.text}>{e.text}</li>)}</ul>
        {scheme.stateNote && <>
          <h2>{t('scheme.stateNote', { state: scheme.stateNote.state })}</h2>
          <p>{scheme.stateNote.text}</p>
        </>}
      </section>

      <section className="card">
        <h2>{t('scheme.words')}</h2>
        <dl className="words">
          {many<{ word: string; meaning: string }[]>(`words.${id}`).map(({ word, meaning }) => (
            <div key={word}><dt>{word}</dt><dd>{meaning}</dd></div>
          ))}
        </dl>
      </section>

      {scheme.helplines.length > 0 && (
        <section>
          <h2>{t('scheme.helplines')}</h2>
          {scheme.helplines.map((line) => <Contact key={line.value} {...line} />)}
        </section>
      )}
      <div className="actions"><OutsideLink look="button" href={scheme.officialLink}>{t('scheme.official')}</OutsideLink></div>
      <p><OutsideLink look="more" href={scheme.sourceUrl}>{t('scheme.source')}</OutsideLink></p>
    </Screen>
  )
}

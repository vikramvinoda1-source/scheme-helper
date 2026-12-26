/** What to carry and ask. Only helplines that we checked on official websites are shown. */
import { recommend, schemes } from '../ai/recommend'
import { Contact, Screen } from '../components/parts'
import { useText } from '../i18n'
import { useStore } from '../store'

export function Help() {
  const { t, many, scheme: getScheme } = useText()
  const { complete } = useStore()
  const result = complete && recommend(complete)
  const mine = result ? [...result.ai, ...result.alsoWorthChecking].map(({ id }) => getScheme(id)) : []
  const list = (key: string) => <ul>{many<string[]>(key).map((text) => <li key={text}>{text}</li>)}</ul>

  return (
    <Screen title={t('help.title')} back={complete ? { to: '#/results', label: t('nav.backToResults') } : { to: '#/', label: t('nav.back') }}>
      <p className="lead">{t('help.intro')}</p>
      <section className="card"><h2>{t('help.where')}</h2>{list('help.whereList')}</section>
      <section className="card">
        <h2>{t('help.carry')}</h2>
        {mine.length ? <>
          <p>{t('help.carryResults')}</p>
          {mine.map((scheme) => (
            <div key={scheme.id}><h3>{scheme.name}</h3><ul>{scheme.documents.map((d) => <li key={d.id}>{d.text}</li>)}</ul></div>
          ))}
        </> : <p>{t('help.carryGeneral')}</p>}
      </section>
      <section className="card"><h2>{t('help.ask')}</h2>{list('help.askList')}</section>
      <section>
        <h2>{t('help.helplines')}</h2>
        <p>{t('help.helplinesHint')}</p>
        {schemes.flatMap(({ id }) => getScheme(id).helplines).map((line) => <Contact key={line.value} {...line} />)}
      </section>
      <section className="notice"><h2>{t('help.safe')}</h2><p>{t('help.safeText')}</p></section>
    </Screen>
  )
}

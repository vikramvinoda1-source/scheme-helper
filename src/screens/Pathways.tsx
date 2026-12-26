/** Training and job options for the user's need and age. No live job listings. */
import { Contact, OutsideLink, Screen, Verified } from '../components/parts'
import file from '../data/pathways.json'
import { statusNote, useText } from '../i18n'
import { useStore } from '../store'

interface Pathway {
  id: string; needs: string[]; ages: string[]
  scheme?: string // one of our four schemes, so its facts come from schemes.json
  name?: string; text?: string; link?: string; helpline?: string
}
export const pathways = file.pathways as Pathway[]

export function Pathways() {
  const { t, option, scheme: getScheme, pathway } = useText()
  const { answers, complete } = useStore()
  const { need, age_group: age } = answers
  const shown = pathways.filter((p) => (!need || p.needs.includes(need)) && (!age || p.ages.includes(age)))

  return (
    <Screen title={t('pathways.title')} back={complete ? { to: '#/results', label: t('nav.backToResults') } : { to: '#/', label: t('nav.back') }}>
      <p>{need ? t('pathways.forNeed', { need: option('need', need).label }) : t('pathways.forAll')} {t('pathways.noJobs')}</p>
      {(need === 'health' || need === 'housing') && <p className="notice">{t('pathways.noDirect')}</p>}
      {shown.length === 0 && <p className="notice">{t('pathways.none')}</p>}
      <ul className="plain">
        {shown.map((p) => {
          const scheme = p.scheme ? getScheme(p.scheme) : null
          const { name, text } = scheme ? { name: scheme.name, text: `${scheme.benefit} ${statusNote(scheme)}` } : pathway(p)
          return (
            <li key={p.id} className="card">
              <h2>{name}</h2>
              <p>{text}</p>
              {p.helpline && <Contact label={t('pathways.call')} value={p.helpline} type="phone" />}
              {scheme
                ? <a className="button second" href={`#/scheme/${scheme.id}`}>{t('results.details', { scheme: name })}</a>
                : <OutsideLink look="more" href={p.link!}>{t('pathways.open', { name })}</OutsideLink>}
              <Verified verified date={scheme?.lastVerified ?? file.lastVerified} />
            </li>
          )
        })}
      </ul>
    </Screen>
  )
}

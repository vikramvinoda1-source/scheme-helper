/** The website's front page. The Windows and Android apps skip it. */
import { useEffect, useState } from 'react'
import { schemes } from '../ai/recommend'
import { Disclaimer, LanguageChoice, OutsideLink } from '../components/parts'
import { Icon } from '../components/Icon'
import { useText } from '../i18n'
import { detectDevice, type Device } from '../platform'

const POVERTY_SOURCE = 'https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=1940125'
const DEVICES: Device[] = ['windows', 'android', 'ios']

function Install() {
  const { t, many } = useText()
  const [found] = useState(detectDevice)
  const [device, setDevice] = useState(found)
  return (
    <section id="install">
      <h2>{t('home.installTitle')}</h2>
      <p>{t('home.installWhy')}</p>
      <p>{found ? t('home.installFor', { device: t(`home.devices.${found}`) }) : t('home.installUnknown')}</p>
      <div className="tabs" role="group" aria-label={t('home.installChoose')}>
        {DEVICES.map((d) => (
          <button key={d} type="button" className="choice" aria-pressed={device === d} onClick={() => setDevice(d)}>{t(`home.devices.${d}`)}</button>
        ))}
      </div>
      <div role="status">
        {device && <ol className="card">{many<string[]>(`home.installSteps.${device}`).map((step) => <li key={step}>{step}</li>)}</ol>}
      </div>
    </section>
  )
}

export function Home() {
  const { t, many, percent, scheme: getScheme } = useText()
  useEffect(() => { document.title = t('app.name') }, [t])
  const figures = [{ value: 0.2485, years: '2015-16' }, { value: 0.1496, years: '2019-21' }]
  return (
    <>
      <div className="hero">
        <div>
          <LanguageChoice label={t('nav.language')} />
          <h1 tabIndex={-1}>{t('home.title')}</h1>
          <p className="lead">{t('home.lead')}</p>
          <a className="button" href="#/start">{t('nav.start')}</a>
          <Disclaimer />
        </div>
        <figure className="preview" aria-label={t('home.previewLabel')}>
          <p className="bubble">{t('home.previewQuestion')}</p>
          <p className="bubble me">{t('home.previewAnswer')}</p>
          <p className="bubble"><strong>{t('home.previewResult')}</strong> {t('home.previewReason')}</p>
        </figure>
      </div>

      <div className="home">
        <section>
          <h2>{t('home.problemTitle')}</h2>
          <p>{t('home.problemText')}</p>
          <div className="columns two">
            {figures.map(({ value, years }) => (
              <p key={years} className="card"><span className="figure">{percent(value, 2)}</span> {t('home.figureLabel', { years })}</p>
            ))}
          </div>
          <p className="small">{t('home.figureNote')} <OutsideLink look="more" href={POVERTY_SOURCE}>{t('home.figureSource')}</OutsideLink></p>
        </section>

        <section>
          <h2>{t('home.stepsTitle')}</h2>
          <ol className="columns three plain steps">
            {many<{ title: string; text: string }[]>('home.steps').map(({ title, text }) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}
          </ol>
        </section>

        <section>
          <h2>{t('home.schemesTitle')}</h2>
          <ul className="columns two plain">
            {schemes.map(({ id }) => {
              const scheme = getScheme(id)
              return (
                <li key={id} className="card scheme">
                  <p className="area">{scheme.area}</p>
                  <h3>{scheme.name}</h3>
                  <p>{scheme.benefit}</p>
                  <a className="more" href={`#/scheme/${id}`} aria-label={t('results.details', { scheme: scheme.name })}>{t('results.detailsShort')}</a>
                </li>
              )
            })}
          </ul>
        </section>

        <section className="promises">
          <h2>{t('home.privacyTitle')}</h2>
          <ul className="plain">{many<string[]>('home.privacy').map((text) => <li key={text}><Icon name="check" />{text}</li>)}</ul>
        </section>

        <Install />
        <div className="actions"><a className="button" href="#/start">{t('nav.start')}</a></div>
      </div>
    </>
  )
}

import { Disclaimer, Screen } from '../components/parts'
import { useText } from '../i18n'

const TEAM = ['Aryan', 'V.M. Shashank', 'Raveendhiraa', 'Vikram Vinod']

export function About() {
  const { t } = useText()
  return (
    <Screen title={t('about.title')}>
      <p className="lead">{t('about.project')}</p>
      <p>{t('about.projectText')}</p>
      <dl className="card words">
        <div><dt>{t('about.school')}</dt><dd>{t('about.schoolName')}</dd></div>
        <div><dt>{t('about.class')}</dt><dd>{t('about.className')}</dd></div>
        <div><dt>{t('about.guide')}</dt><dd>Mrs. Bhuvanalakshmi</dd></div>
        <div><dt>{t('about.team')}</dt><dd><ul>{TEAM.map((name) => <li key={name}>{name}</li>)}</ul></dd></div>
      </dl>
      <p>{t('about.independent')}</p>
      <Disclaimer />
    </Screen>
  )
}

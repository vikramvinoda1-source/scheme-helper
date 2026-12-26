/** The real decision path for the user's answers, the real test score, and the limits. */
import { passesRule, recommend, schemes, type Answers, type Step } from '../ai/recommend'
import metrics from '../../ml/metrics.json'
import { Icon } from '../components/Icon'
import { Screen } from '../components/parts'
import { useText } from '../i18n'
import { useStore } from '../store'

const EXAMPLE: Answers = { age_group: '36_59', occupation: 'farming', income_range: 'up_to_1_2_lakh', need: 'farming', setting: 'rural' }

function DecisionPath({ answers }: { answers: Answers }) {
  const { t, percent, className, scheme: getScheme } = useText()
  const { path, probabilities, samples, removedByRules } = recommend(answers)
  const question = (step: Step) => t(`treeQuestions.${step.field}.${'is' in step ? step.is : step.upTo}`)
  const labels = Object.entries(probabilities).filter(([, p]) => p > 0).sort(([, a], [, b]) => b - a)
  return (
    <>
      <ol className="path">
        {path.map((step, i) => (
          <li key={i}>
            <span>{question(step)}</span>
            <strong className={step.yes ? 'yes' : 'no'}>{t(step.yes ? 'how.yes' : 'how.no')}</strong>
          </li>
        ))}
        <li className="end">
          <h3>{t('how.end')}: {className(labels[0]![0])}</h3>
          <p>{t('how.endText', { samples })}</p>
          <ul className="plain bars">
            {labels.map(([id, p]) => (
              <li key={id}>
                <span>{className(id)}</span><span>{percent(p, 1)}</span>
                <span className="bar" aria-hidden="true"><span style={{ width: `${p * 100}%` }} /></span>
              </li>
            ))}
          </ul>
          <p className="small">{t('how.endNote')}</p>
        </li>
      </ol>
      <h3>{t('how.rules')}</h3>
      <p>{t('how.rulesText')}</p>
      <ul className="plain rules">
        {schemes.map(({ id }) => {
          const scheme = getScheme(id)
          const broken = scheme.rules.filter((rule) => !passesRule(rule, answers))
          return (
            <li key={id}>
              <Icon name={broken.length ? 'cross' : 'check'} />
              <div>
                <strong>{scheme.name}</strong>: {t(broken.length ? 'how.fail' : 'how.pass')}
                {removedByRules.includes(id) && <p><strong>{t('how.removed')}</strong></p>}
                {broken.map((rule) => <p key={rule.id} className="small">{rule.why}</p>)}
              </div>
            </li>
          )
        })}
      </ul>
    </>
  )
}

export function HowItWorks() {
  const { t, many, percent } = useText()
  const { complete } = useStore()
  const { data } = metrics
  const groups = Object.entries({ ...metrics.accuracyByGender, ...metrics.accuracyBySetting })
  return (
    <Screen title={t('how.title')} back={complete ? { to: '#/results', label: t('nav.backToResults') } : { to: '#/', label: t('nav.back') }}>
      <h2>{t('how.problem')}</h2>
      <p>{t('how.problemText')}</p>

      <section className="card">
        <h2>{t('how.path')}</h2>
        <p>{t('how.pathText')}</p>
        <p className="notice">{t(complete ? 'how.yours' : 'how.example')}</p>
        <DecisionPath answers={complete ?? EXAMPLE} />
      </section>

      <section className="card">
        <h2>{t('how.score')}</h2>
        <p className="figure">{percent(metrics.testAccuracy, 2)}</p>
        <p>{t('how.scoreText', { score: percent(metrics.testAccuracy, 2), tested: data.testedOn })}</p>
        <p>{t('how.scoreNoise', { noise: data.wrongLabelsAddedOnPurpose, profiles: data.profiles })}</p>
        <h3>{t('how.groups')}</h3>
        <p>{t('how.groupsText')}</p>
        <ul className="plain groups">
          {groups.map(([group, { accuracy, profiles }]) => (
            <li key={group}>
              <span>{t(`how.groupNames.${group}`)}</span><strong>{percent(accuracy, 1)}</strong>
              <span className="small">{t('how.groupCount')}: {profiles}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="notice">
        <h2>{t('how.limits')}</h2>
        <ul>{many<string[]>('how.limitsList').map((text) => <li key={text}>{text}</li>)}</ul>
      </section>
    </Screen>
  )
}

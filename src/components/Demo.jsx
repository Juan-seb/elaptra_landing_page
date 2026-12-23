import { useEffect, useState } from 'react'
import { useLang } from '../i18n/LangContext.jsx'
import { CASES, EXAMPLES } from '../data/demoCases.js'
import { cx } from '../lib/cx.js'
import { formatCOP } from '../lib/format.js'
import Section from './ui/Section.jsx'
import SectionHead from './ui/SectionHead.jsx'
import CellGrid, { Cell } from './ui/CellGrid.jsx'
import Options, { Option } from './ui/Options.jsx'
import Badge from './ui/Badge.jsx'
import Range from './ui/Range.jsx'
import Icon from './ui/Icon.jsx'
import DemoPrivacy from './DemoPrivacy.jsx'

const STEPS = [1, 2, 3]
const STEP_MS = 450

const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
// 'Topic=Return|Urgency=High' -> [['Topic', 'Return'], ['Urgency', 'High']]
const parseFields = (text) => text.split('|').map((pair) => pair.split('='))

function Bars({ values, highlight }) {
  const { t } = useLang()
  const top = Math.max(...values)
  return (
    <div role="img" aria-label={t('demo.chart', { v: values.join(', ') })} className="mb-6 flex h-36 items-end gap-3">
      {values.map((v, i) => (
        <div key={i} className="flex h-full flex-1 flex-col justify-end text-center font-mono text-xs text-muted">
          <span className={highlight.includes(i) ? 'text-ink' : ''}>{v}</span>
          <span className={cx('my-1.5 block rounded-sm', highlight.includes(i) ? 'bg-accent-ink' : 'bg-line-strong')} style={{ height: `${(v / top) * 70}%` }} />
          <span>{t('demo.week', { n: i + 1 })}</span>
        </div>
      ))}
    </div>
  )
}

function CasePanel({ item, example, step, onPick }) {
  const { t } = useLang()
  const base = `demo.c.${item.id}`
  const ex = `${base}.e${example}`
  const done = step >= STEPS.length
  const human = item.human.includes(example)
  return (
    <CellGrid className="lg:grid-cols-2">
      <Cell>
        <p className="mb-6 text-muted">{t(`${base}.desc`)}</p>
        <Options label={t('demo.pick')}>
          {EXAMPLES.map((n) => (
            <Option key={n} on={n === example} onClick={() => onPick(n)}>
              {t(`${base}.e${n}.name`)}
            </Option>
          ))}
        </Options>
        <h3 className="mt-8 text-sm text-muted">{t('demo.in')}</h3>
        <p className="mt-2 rounded-md rounded-bl-none bg-accent-soft p-4 text-ink">{t(`${ex}.in`)}</p>
        <h3 className="mt-8 text-sm text-muted">{t('demo.steps')}</h3>
        <ol className="mt-3 space-y-2.5">
          {STEPS.map((n) => (
            <li key={n} className={cx('flex items-center gap-3 transition-colors', step >= n ? 'text-ink' : 'text-muted')}>
              <span className={cx('flex h-6 w-6 items-center justify-center rounded-sm border font-mono text-xs', step >= n ? 'border-accent-ink text-accent-ink' : 'border-line-strong')}>
                {step >= n ? <Icon name="check" className="h-3.5 w-3.5" /> : n}
              </span>
              {t(`${base}.s${n}`)}
            </li>
          ))}
        </ol>
      </Cell>
      <Cell marked>
        <div aria-live="polite" aria-busy={!done} className={cx('transition-opacity duration-300 motion-reduce:transition-none', done ? 'opacity-100' : 'opacity-0')}>
          <h3 className="mb-5 text-h3 font-medium text-ink">{t('demo.result')}</h3>
          {item.bars && <Bars values={item.bars} highlight={item.highlight[example - 1]} />}
          <dl className="divide-y divide-line border-y border-line text-sm">
            {parseFields(t(`${ex}.f`)).map(([name, value]) => (
              <div key={name} className="flex justify-between gap-6 py-2.5">
                <dt className="text-muted">{name}</dt>
                <dd className="text-right font-mono text-ink">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-sm text-muted">{t('demo.reply')}</p>
          <p className="mt-2 text-ink">{t(`${ex}.out`)}</p>
          <p className="mt-3 font-mono text-xs text-muted">
            {t('demo.source')}: {t(`${ex}.src`)}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-line pt-5 text-sm">
            <Badge strong={human}>{t(human ? 'demo.human' : 'demo.auto')}</Badge>
            <span className="text-muted">{t(`${ex}.why`)}</span>
          </div>
        </div>
      </Cell>
    </CellGrid>
  )
}

// The numbers come only from what the visitor has opened, plus the example minutes in demoCases.js.
function Session({ runs }) {
  const { t } = useLang()
  const rows = runs.map(({ id, example }) => {
    const item = CASES.find((c) => c.id === id)
    return { id, example, minutes: item.manual - item.review, human: item.human.includes(example), fields: parseFields(t(`demo.c.${id}.e${example}.f`)).length }
  })
  const sum = (key) => rows.reduce((total, r) => total + Number(r[key]), 0)
  const totals = [
    ['runs', rows.length],
    ['fields', sum('fields')],
    ['minutes', sum('minutes')],
    ['human', sum('human')],
  ]
  return (
    <div className="mt-10">
      <h3 className="mb-5 text-h3 font-medium text-ink">{t('demo.session')}</h3>
      <CellGrid className="grid-cols-2 lg:grid-cols-4">
        {totals.map(([key, value]) => (
          <Cell key={key} compact>
            <p className="font-head text-2xl font-light text-accent-ink">{value}</p>
            <p className="mt-1 text-sm text-muted">{t(`demo.m.${key}`)}</p>
          </Cell>
        ))}
      </CellGrid>
      <details className="group mt-px rounded-md border border-line bg-surface">
        <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 px-7 py-3 font-medium text-ink lg:px-8 [&::-webkit-details-marker]:hidden">
          {t('demo.log')}
          <Icon name="close" className="h-4 w-4 rotate-45 transition-transform group-open:rotate-0 motion-reduce:transition-none" />
        </summary>
        <div className="overflow-x-auto px-7 pb-6 lg:px-8">
          <table className="w-full text-left font-mono text-xs">
            <thead className="text-muted">
              <tr>
                {['case', 'example', 'fields', 'who'].map((key) => (
                  <th key={key} scope="col" className="py-2 pr-4 font-normal">
                    {t(`demo.log.${key}`)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="text-ink">
              {rows.map((r) => (
                <tr key={r.id + r.example} className="border-t border-line">
                  <td className="py-2 pr-4">{t(`demo.c.${r.id}.tab`)}</td>
                  <td className="py-2 pr-4">{t(`demo.c.${r.id}.e${r.example}.name`)}</td>
                  <td className="py-2 pr-4">{r.fields}</td>
                  <td className="py-2 pr-4">{t(r.human ? 'demo.log.human' : 'demo.log.auto')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </div>
  )
}

function Hours({ item }) {
  const { lang, t } = useLang()
  const { start, max, step } = item.volume
  const [volume, setVolume] = useState(start)
  const hours = Math.round((volume * (item.manual - item.review)) / 60)
  return (
    <CellGrid className="mt-6 lg:grid-cols-2">
      <Cell>
        <div className="flex items-baseline justify-between gap-4">
          <label htmlFor="demo-volume" className="text-ink">
            {t('demo.vol')}
          </label>
          <output htmlFor="demo-volume" className="font-mono text-ink">
            {formatCOP(volume, lang)}
          </output>
        </div>
        <Range id="demo-volume" min={step} max={max} step={step} value={volume} onChange={setVolume} />
        <p className="mt-3 text-sm text-muted">{t('demo.assume', { a: item.manual, b: item.review })}</p>
      </Cell>
      <Cell>
        <p className="text-sm text-muted">{t('demo.hours')}</p>
        <p className="mt-1 font-head text-h2 font-light text-accent-ink">{formatCOP(hours, lang)}</p>
        <a href="#calculator" className="mt-2 inline-flex min-h-11 items-center text-ink underline decoration-1 underline-offset-4">
          {t('demo.calc')}
        </a>
      </Cell>
    </CellGrid>
  )
}

export default function Demo() {
  const { t } = useLang()
  const [id, setId] = useState(CASES[0].id)
  const [example, setExample] = useState(1)
  const [step, setStep] = useState(STEPS.length)
  const [runs, setRuns] = useState([{ id: CASES[0].id, example: 1 }])
  const item = CASES.find((c) => c.id === id)

  useEffect(() => {
    if (step >= STEPS.length) return undefined
    const timer = setTimeout(() => setStep(step + 1), STEP_MS)
    return () => clearTimeout(timer)
  }, [step])

  function open(nextId, nextExample) {
    setId(nextId)
    setExample(nextExample)
    if (nextId === 'privacy') return
    setStep(calm() ? STEPS.length : 0)
    if (!runs.some((r) => r.id === nextId && r.example === nextExample)) setRuns([...runs, { id: nextId, example: nextExample }])
  }

  return (
    <Section id="demo" tone="alt" labelledBy="demo-title">
      <SectionHead id="demo-title" eyebrow={t('demo.eyebrow')} title={t('demo.h2')} lead={t('demo.lead')} />
      <CellGrid className="mb-6 grid-cols-2 md:grid-cols-3 xl:grid-cols-6">
        {CASES.map((c) => (
          <button
            key={c.id}
            type="button"
            aria-pressed={c.id === id}
            onClick={() => open(c.id, 1)}
            className={cx('cell flex min-h-24 flex-col items-start justify-between gap-4 bg-surface p-5 text-left text-sm font-medium focus-visible:-outline-offset-2', c.id === id ? 'is-marked text-ink' : 'text-muted')}
          >
            <Icon name={c.icon} className={cx('h-5 w-5', c.id === id ? 'text-accent-ink' : '')} />
            {t(`demo.c.${c.id}.tab`)}
          </button>
        ))}
      </CellGrid>
      {id === 'privacy' ? (
        <DemoPrivacy />
      ) : (
        <>
          <CasePanel item={item} example={example} step={step} onPick={(n) => open(id, n)} />
          <Hours key={id} item={item} />
        </>
      )}
      <Session runs={runs} />
      <p className="mt-6 max-w-[75ch] text-sm text-muted">{t('demo.note')}</p>
    </Section>
  )
}

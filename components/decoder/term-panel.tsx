'use client'

import { CorpusEntry } from '@/lib/corpus'
import { TriggerList } from '@/components/vader/trigger-list'
import { formatCompound } from '@/lib/vader'
import { CATEGORY_PLAIN, MECHANISM_PLAIN } from '@/lib/plain-language'
import { useViewMode } from '@/lib/view-mode'
//import { NeuralReading } from '@/components/neural/neural-reading'
import { COMMUNITY_STYLES } from './community-styles'

const LABEL = 'font-mono text-[11px] font-semibold uppercase tracking-widest text-slate-500'

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h4 className={LABEL}>{title}</h4>
      <p className="mt-1.5 text-sm leading-relaxed text-slate-800">{children}</p>
    </section>
  )
}

export function TermPanel({
  entry,
  onClear,
}: {
  entry: CorpusEntry | null
  onClear: () => void
}) {
  const { isLinguistic, pick } = useViewMode()

  if (!entry) {
    return (
      <div className="p-6">
        <p className="text-sm text-slate-500">
          {pick(
            'Pick a card to see what the post really means.',
            'Select a card to inspect its sociolect breakdown.'
          )}
        </p>
      </div>
    )
  }

  const style = COMMUNITY_STYLES[entry.community]

  return (
    <div className="flex flex-col gap-5 p-4 md:p-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <span className={`border px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${style.chip}`}>
            {style.label}
          </span>
          <h3 className="mt-2 text-xl font-bold leading-snug text-slate-900">
            {entry.targetExpression}
          </h3>
        </div>
        <button
          type="button"
          onClick={onClear}
          className="border border-slate-300 px-2.5 py-1 text-xs font-medium text-slate-600 hover:bg-slate-100"
        >
          Clear
        </button>
      </div>

      {/* The core contrast of the project: what the VADER baseline says vs. what fans mean. */}
      <div className="grid grid-cols-2 border border-slate-300">
        <div className="border-r border-slate-300 p-3">
          <p className={LABEL}>{pick('Basic tool (VADER)', 'VADER (rule-based baseline)')}</p>
          <p className="mt-1 text-sm font-bold text-slate-900">{entry.vaderBaseline.label}</p>
          {isLinguistic && (
            <p className="mt-0.5 font-mono text-xs text-slate-600">
              compound {formatCompound(entry.vaderBaseline.compound)}
            </p>
          )}
        </div>
        <div className="bg-[#0E1E5B] p-3 text-white">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-blue-200">
            {pick('What fans mean', 'Actual intent')}
          </p>
          <p className="mt-1 text-sm font-bold">{entry.nlpComparison.actualIntent}</p>
        </div>
      </div>

      <section>
        <h4 className={LABEL}>{pick('Words the tool flagged', 'VADER trigger words')}</h4>
        <div className="mt-1.5 text-sm leading-relaxed text-slate-800">
          <TriggerList triggers={entry.vaderBaseline.triggers} />
        </div>
      </section>

      <section>
        <h4 className={LABEL}>
          {pick('Neural model reading (offline)', 'Neural model reading (RoBERTa, precomputed)')}
        </h4>
        <div className="mt-1.5">
          <NeuralReading entry={entry} intent={entry.nlpComparison.actualIntent} />
        </div>
      </section>

      <figure className="border-l-4 border-slate-300 bg-slate-50 p-3">
        <blockquote className="whitespace-pre-line text-sm leading-relaxed text-slate-800">
          {entry.tweetText}
        </blockquote>
        {entry.tweetURL && (
          <figcaption className="mt-2">
            <a
              href={entry.tweetURL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-medium text-[#0E1E5B] underline underline-offset-2"
            >
              View source post ↗
            </a>
          </figcaption>
        )}
      </figure>

      <Block title={pick('What the words say', 'Literal meaning')}>{entry.literalMeaning}</Block>
      <Block title={pick('What it means to fans', 'Sociolect meaning')}>
        {isLinguistic ? entry.sociolectMeaning : (entry.casual?.summary ?? entry.sociolectMeaning)}
      </Block>

      <dl className="grid grid-cols-2 gap-3 border-t border-slate-200 pt-4">
        <div>
          <dt className={LABEL}>{pick('Type of slang', 'Category')}</dt>
          <dd className="mt-1 text-sm text-slate-800">
            {pick(CATEGORY_PLAIN[entry.category], entry.category)}
          </dd>
        </div>
        <div>
          <dt className={LABEL}>{pick('Language trick', 'Mechanism')}</dt>
          <dd className="mt-1 text-sm text-slate-800">
            {pick(
              MECHANISM_PLAIN[entry.pragmatics.primaryMechanism],
              entry.pragmatics.primaryMechanism
            )}
          </dd>
        </div>
      </dl>

      {/* The academic analysis is Linguistic view only. */}
      {isLinguistic && <Block title="Pragmatic analysis">{entry.pragmatics.analysis}</Block>}

      <Block title={pick('Why the tool gets it wrong', 'Why VADER misreads it')}>
        {isLinguistic
          ? entry.nlpComparison.whyNLPFails
          : (entry.casual?.whyToolFails ?? entry.nlpComparison.whyNLPFails)}
      </Block>
      <Block title={pick('Where it came from', 'Context')}>{entry.context}</Block>
    </div>
  )
}

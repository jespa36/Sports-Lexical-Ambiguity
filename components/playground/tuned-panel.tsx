'use client'

import { useMemo } from 'react'
import { TriggerList } from '@/components/vader/trigger-list'
import { formatCompound, scoreVader } from '@/lib/vader'
import { scoreTunedVader, TUNED_RULE_COUNT } from '@/lib/vader-tuned'
import { useViewMode } from '@/lib/view-mode'
import { Field, LABEL, PanelShell } from './panel-parts'
import { NeuralReading } from '@/components/neural/neural-reading'
import type { PlaygroundResult } from './types'

/*
 * Comparison view: standard VADER vs sports-tuned VADER on the same post.
 * Tuned VADER rewrites a short list of sports slang into plain words, then runs
 * the same standard VADER. Works on any text, not just corpus posts.
 */
export function TunedPanel({ result }: { result: PlaygroundResult }) {
  const { pick } = useViewMode()

  const text =
    result.status === 'matched'
      ? result.entry.tweetText
      : result.status === 'unmatched'
        ? result.text
        : null

  const data = useMemo(() => {
    if (text === null) return null
    return { standard: scoreVader(text), tuned: scoreTunedVader(text) }
  }, [text])

  return (
    <PanelShell
      id="tuned-heading"
      eyebrow={pick('Slang-aware version', 'Sports-tuned baseline')}
      title={pick('Basic tool vs. slang-aware tool', 'Standard VADER vs. sports-tuned VADER')}
    >
      {data === null ? (
        <p className="text-sm text-slate-600">
          {pick(
            `Pick a preset or type a post, then press Compare. This panel swaps a short list (about ${TUNED_RULE_COUNT} rules) of sports slang for plain words, then scores the post again so you can see what changes.`,
            `Pick a preset or type a post, then press Compare. Tuned VADER rewrites a small hand-built list (about ${TUNED_RULE_COUNT} rules) of sports slang into plain words, then runs the same standard VADER on the result.`
          )}
        </p>
      ) : (
        <div className="flex flex-col gap-4">
          <div className="grid gap-4 md:grid-cols-2">
            <dl className="flex flex-col gap-3 border border-slate-200 p-3">
              <Field label={pick('Basic tool', 'Standard VADER')}>
                {data.standard.label}{' '}
                <span className="font-mono">({formatCompound(data.standard.compound)})</span>
              </Field>
            </dl>
            <dl className="flex flex-col gap-3 border border-slate-200 p-3">
              <Field label={pick('Slang-aware tool', 'Sports-tuned VADER')}>
                {data.tuned.vader.label}{' '}
                <span className="font-mono">({formatCompound(data.tuned.vader.compound)})</span>
              </Field>
            </dl>
          </div>

          <dl className="flex flex-col gap-3">
            <Field label={pick('Slang it swapped', 'Slang rewrites applied')}>
              {data.tuned.rewrites.length === 0 ? (
                <span className="text-slate-700">
                  {pick(
                    "None. The list doesn't have any slang from this post, so both tools give the same answer.",
                    'None. No rule on the list matched this post, so tuned and standard VADER agree.'
                  )}
                </span>
              ) : (
                <ul className="flex flex-wrap gap-2">
                  {data.tuned.rewrites.map((r, i) => (
                    <li
                      key={`${r.matched}-${i}`}
                      className="border border-slate-300 px-2 py-0.5 font-mono text-xs"
                    >
                      {r.matched} → {r.plain}
                    </li>
                  ))}
                </ul>
              )}
            </Field>

            {data.tuned.rewrites.length > 0 && (
              <Field label={pick('Text the tool scored', 'Rewritten text')}>
                <span className="block whitespace-pre-line border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-xs leading-relaxed text-slate-800">
                  {data.tuned.rewritten}
                </span>
              </Field>
            )}

            <Field label={pick('Words that drove the new score', 'Trigger words (after rewrite)')}>
              <TriggerList triggers={data.tuned.vader.triggers} />
            </Field>

            
            <Field label={pick('Neural model (offline)', 'Neural model reading (precomputed)')}>
              {result.status === 'matched' ? (
                <NeuralReading
                  entry={result.entry}
                  intent={result.entry.nlpComparison.actualIntent}
                />
              ) : (
                <span className="text-sm text-slate-600">
                  {pick(
                    "Only the preset posts have a neural reading. Typed posts aren't scored, because that would mean a big model download in your browser.",
                    'Saved readings exist for corpus posts only. Live in-browser scoring of typed posts is not built (it would need a download of roughly 126 MB).'
                  )}
                </span>
              )}
            </Field>
            
            {result.status === 'matched' && (
              <Field label={pick('What fans mean', 'Annotated intent')}>
                {result.entry.nlpComparison.actualIntent}
                <span className="mt-1 block text-xs text-slate-600">
                  {pick(
                    'Compare this with both scores above. Banter and sarcasm are not good or bad on their own, so a positive or negative score is only a rough match.',
                    'Sarcastic/Banter is a pragmatic intent, not a sentiment class, so comparing it with a Positive/Neutral/Negative label is only a rough match.'
                  )}
                </span>
              </Field>
            )}
          </dl>

          <p className="border-t border-slate-300 pt-3 text-xs leading-relaxed text-slate-600">
            <span className={LABEL}>{pick('Heads up', 'Limitation')}</span>
            <br />
            {pick(
              "I wrote the slang list while looking at these same posts, so the preset results show what the idea can do, not how accurate it is. It can't catch sarcasm or slang that isn't on the list.",
              'The slang list was written while looking at these same corpus posts, so results on the presets are a demonstration, not an accuracy measure. It cannot detect sarcasm, in-jokes, or slang outside the list.'
            )}
          </p>
        </div>
      )}
    </PanelShell>
  )
}

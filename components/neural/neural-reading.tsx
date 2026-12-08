'use client'

import type { FanIntent } from '@/lib/corpus'
import { getNeuralLabel, NEURAL_MODEL_NAME, type NeuralSentiment } from '@/lib/neural'
import { useViewMode } from '@/lib/view-mode'


const TITLE_CASE: Record<NeuralSentiment, string> = {
  negative: 'Negative',
  neutral: 'Neutral',
  positive: 'Positive',
}

/*
 * Saved reading from the offline neural model, for corpus posts.
 * Mapping to the annotated intent: Positive and Neutral line up with the model's
 * positive and neutral. Sarcastic/Banter has no matching class, so it is not scored
 * as a match or a miss.
 */
export function NeuralReading({
  entry,
  intent,
}: {
  entry: { id: string; tweetText: string }
  intent: FanIntent
}) {
  const { isLinguistic, pick } = useViewMode()
  const neural = getNeuralLabel(entry)

  if (!neural) {
    return (
      <p className="text-sm text-slate-600">
        {pick(
          'Not available for this post yet.',
          'No saved neural label for this post yet.'
        )}
      </p>
    )
  }

  const top = Math.round(neural.scores[neural.label] * 100)
  const isBanter = intent === 'Sarcastic/Banter'
  const matches = TITLE_CASE[neural.label] === intent

  return (
    <div className="text-sm leading-relaxed text-slate-800">
      <p>
        <span className="font-bold text-slate-900">{TITLE_CASE[neural.label]}</span>{' '}
        <span className="font-mono text-xs text-slate-600">({top}% sure)</span>
      </p>
      {isLinguistic && (
        <p className="mt-0.5 font-mono text-xs text-slate-600">
          neg {neural.scores.negative.toFixed(2)} · neu {neural.scores.neutral.toFixed(2)} · pos{' '}
          {neural.scores.positive.toFixed(2)}
        </p>
      )}
      <p className="mt-1.5 text-xs text-slate-600">
        {isBanter
          ? pick(
              "Fans mean banter here. The model can only say positive, neutral or negative, so I can't call this a match or a miss. Read it as its guess at the tone of the words.",
              'The annotated intent is Sarcastic/Banter, which is a pragmatic intent and not a sentiment class. The model has no matching label, so this is shown for reference and is not scored as a match or a miss.'
            )
          : matches
            ? pick('This matches what fans mean.', `Matches the annotated intent (${intent}).`)
            : pick(
                `This doesn't match what fans mean (${intent}).`,
                `Does not match the annotated intent (${intent}).`
              )}
      </p>
      {isLinguistic && (
        <p className="mt-1 text-xs text-slate-500">
          {NEURAL_MODEL_NAME}, precomputed offline. Typed posts are not scored by this model.
        </p>
      )}
    </div>
  )
}

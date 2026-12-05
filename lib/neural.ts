import data from './neural-labels.json'

/*
 * Neural sentiment labels, computed offline by scripts/neural-labels.mjs and saved
 * in lib/neural-labels.json. The site only reads that file, so visitors download no model.
 *
 * Model: twitter-roberta-base-sentiment-latest (trained on tweets). It picks one of
 * negative / neutral / positive. It has no "sarcastic" or "banter" class.
 */

export type NeuralSentiment = 'negative' | 'neutral' | 'positive'

export interface NeuralLabel {
  label: NeuralSentiment
  scores: Record<NeuralSentiment, number>
}

interface NeuralFile {
  labels: Record<string, { text: string; label: NeuralSentiment; scores: Record<NeuralSentiment, number> }>
}

const FILE = data as unknown as NeuralFile

export const NEURAL_MODEL_NAME = 'twitter-roberta-base-sentiment-latest'

/* Returns the saved label only if it was made from this exact post text. */
export function getNeuralLabel(entry: { id: string; tweetText: string }): NeuralLabel | null {
  const saved = FILE.labels[entry.id]
  if (!saved || saved.text !== entry.tweetText) return null
  return { label: saved.label, scores: saved.scores }
}

/* How many corpus posts have a saved label, for honest counts in the UI. */
export const NEURAL_LABEL_COUNT = Object.keys(FILE.labels).length

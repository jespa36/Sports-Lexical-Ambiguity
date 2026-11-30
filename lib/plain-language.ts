import type { FeatureCategory, PragmaticMechanism } from './corpus'

/* Fan-friendly names for the academic labels. Casual view shows these; Linguistic view shows the originals. */

export const CATEGORY_PLAIN: Record<FeatureCategory, string> = {
  'Lexical Ambiguity (Polysemy)': 'One word, different meanings',
  'Valence Inversion': 'Bad word, big praise',
  'Multi-Word Expression': 'Phrase with a hidden meaning',
  'Morphological Blend': 'Mashed-up fan word',
}

export const MECHANISM_PLAIN: Record<PragmaticMechanism, string> = {
  'Speech Act': 'Words that do something (greet, roast, hype)',
  Presupposition: 'Inside knowledge assumed',
  'Conversational Implicature': 'A hint, not said out loud',
  'In-group signaling': 'A fans-only signal',
  'Banter / Face-threat': 'Trash talk and roasting',
}

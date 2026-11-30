import { scoreVader, type VaderResult } from './vader'

/*
 * Sports-tuned VADER (separate from standard VADER).
 *
 * How it works: a small hand-built slang list rewrites sports slang into plain
 * words VADER already knows, then the rewritten text goes through the untouched
 * scoreVader() from ./vader. Standard VADER is not edited or replaced.
 *
 * Why a rewrite instead of editing VADER's dictionary: the vader-sentiment
 * package bundles its own copy of the lexicon, so changing the exported lexicon
 * does not change its scores.
 *
 * Rules are context-sensitive on purpose. "is cooking" (playing great) and
 * "got cooked" (got beaten) are opposite, and "cap" is only slang in "that's
 * cap" (it is also the salary cap). Rules run in order, so specific phrases go
 * before single words.
 *
 * Limits: the list is small (about 20 rules), tuned by hand, and was written
 * while looking at the same posts it is demonstrated on. Treat results on the
 * preset posts as a demonstration, not an accuracy score. It cannot catch
 * sarcasm, in-jokes, or slang that is not on the list.
 */

interface SlangRule {
  /** Slang as shown to the reader. */
  slang: string
  /** Plain-word replacement VADER can score. */
  plain: string
  pattern: RegExp
  /** Replacement string (may use $1). Defaults to `plain`. */
  replace?: string
}

const RULES: SlangRule[] = [
  // Voice matters: "got cooked" is passive (beaten), "is cooking" is active (playing great).
  {
    slang: 'got / is cooked',
    plain: 'beaten badly',
    pattern: /\b(?:got|get|gets|getting|was|were|been|is|are|be|he'?s|they'?re)\s+(?:absolutely\s+|completely\s+|so\s+)?cooked\b/gi,
  },
  {
    slang: 'let him cook',
    plain: 'let him play great',
    pattern: /\blet\s+(him|her|them|\w+)\s+cook\b/gi,
    replace: 'let $1 play great',
  },
  {
    slang: 'is / was cooking',
    plain: 'playing great',
    pattern: /\b(?:is|are|was|were|he'?s|they'?re)\s+(?:really\s+|absolutely\s+)?cooking\b/gi,
  },
  { slang: 'cooking', plain: 'playing great', pattern: /\bcooking\b/gi },
  { slang: 'cooked', plain: 'beaten badly', pattern: /\bcooked\b/gi },
  { slang: 'goated', plain: 'excellent', pattern: /\bgoated\b/gi },
  { slang: 'glazing', plain: 'praising', pattern: /\bglaz(?:ing|es|ed|e)\b/gi },
  { slang: 'washed', plain: 'useless', pattern: /\bwashed\b/gi },
  { slang: 'bottlers', plain: 'chokers', pattern: /\bbottlers?\b/gi },
  { slang: 'bottled it', plain: 'choked', pattern: /\bbottl(?:ed|ing)\b/gi },
  { slang: "that's cap", plain: 'fake', pattern: /\b(?:that'?s|thats|it'?s|all|is)\s+cap\b/gi },
  { slang: 'no cap', plain: 'honestly', pattern: /\bno\s+cap\b/gi },
  { slang: 'so mid', plain: 'bad', pattern: /\b(?:so|is|was|that'?s)\s+mid\b/gi },
  {
    slang: 'cracked',
    plain: 'excellent',
    pattern: /\b(?:is|are|he'?s|they'?re|so)\s+cracked\b/gi,
  },
  { slang: 'clutch', plain: 'brilliant', pattern: /\bclutch\b/gi },
  { slang: 'nasty / filthy (play)', plain: 'excellent', pattern: /\b(?:nasty|filthy)(?=\s+(?:dunk|play|pass|goal|shot|move|finish|touch|assist|save)\b)/gi },
  { slang: 'bum', plain: 'terrible', pattern: /\bbum\b/gi },
  { slang: 'shook', plain: 'scared', pattern: /\bshook\b/gi },
  { slang: 'bricked', plain: 'missed badly', pattern: /\bbricked\b/gi },
  { slang: 'got buckets', plain: 'scoring great', pattern: /\b(?:got|has|have)\s+buckets\b/gi },
  // Case-sensitive on purpose: only a capital W or L counts as the "win / loss" slang.
  { slang: 'a W', plain: 'win', pattern: /\b(a|the|big|huge|massive|another)\s+W\b/g, replace: '$1 win' },
  { slang: 'an L', plain: 'loss', pattern: /\b(an|the|big|huge|massive|another)\s+L\b/g, replace: '$1 loss' },
  { slang: 'a dub', plain: 'win', pattern: /\bdubs?\b/gi },
  // Chants and cheers that carry positive feeling but are not English words.
  { slang: 'visca / forza / hala', plain: 'cheers for', pattern: /\b(?:visca|forza|hala)\b/gi },
  { slang: 'fuckery (praise)', plain: 'amazing', pattern: /\bthis\s+fuckery\b/gi },
]

export interface SlangRewrite {
  /** Exact text that matched in the post. */
  matched: string
  /** What it was rewritten to. */
  plain: string
}

export interface TunedVaderResult {
  original: string
  rewritten: string
  rewrites: SlangRewrite[]
  /** Standard VADER run on the rewritten text. */
  vader: VaderResult
}

export function scoreTunedVader(text: string): TunedVaderResult {
  let rewritten = text
  const rewrites: SlangRewrite[] = []

  for (const rule of RULES) {
    const replacement = rule.replace ?? rule.plain
    rewritten = rewritten.replace(rule.pattern, (...args) => {
      const matched = args[0] as string
      // Build the replaced text so recorded rewrites show what actually went in.
      const out = replacement.replace(/\$(\d)/g, (_, n) => (args[Number(n)] as string) ?? '')
      rewrites.push({ matched, plain: out })
      return out
    })
  }

  return { original: text, rewritten, rewrites, vader: scoreVader(rewritten) }
}

/* How many slang rules exist, for honest "about N rules" wording in the UI. */
export const TUNED_RULE_COUNT = RULES.length

/*
 * Offline neural sentiment labels for the corpus.
 *
 * Run this once on your own computer (not part of the site build):
 *
 *   npm install --no-save @huggingface/transformers
 *   npm run labels
 *
 * It reads every post in lib/corpus.ts, runs the Twitter-trained sentiment model
 * (twitter-roberta-base-sentiment-latest), and saves the result to lib/neural-labels.json.
 * The site then just reads that file, so visitors download no model.
 *
 * - Only posts that are new or whose text changed are labeled. Use --force to redo all.
 * - Use --dry-run to see which posts would be labeled without loading the model.
 * - The first run downloads the model (about 126 MB). After that it works offline.
 */
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import ts from 'typescript'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const OUT = path.join(ROOT, 'lib', 'neural-labels.json')
const MODEL = 'Xenova/twitter-roberta-base-sentiment-latest'
const DTYPE = 'q8' // 8-bit version of the model, about 126 MB
const force = process.argv.includes('--force')
const dryRun = process.argv.includes('--dry-run')

/* Load the corpus from lib/corpus.ts without building the site. */
function loadCorpus() {
  const source = readFileSync(path.join(ROOT, 'lib', 'corpus.ts'), 'utf8')
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  })
  const stubRequire = (name) => {
    if (name === './vader') return { scoreVader: () => ({}) } // scores are not needed here
    return createRequire(import.meta.url)(name)
  }
  const mod = { exports: {} }
  new Function('exports', 'require', 'module', outputText)(mod.exports, stubRequire, mod)
  return mod.exports.SPORTSTWT_CORPUS.map((e) => ({ id: e.id, text: e.tweetText }))
}

/* The model was trained with @mentions and links replaced by placeholders. */
const prepare = (text) =>
  text
    .split(' ')
    .map((t) => (t.startsWith('@') && t.length > 1 ? '@user' : t.startsWith('http') ? 'http' : t))
    .join(' ')

const existing = existsSync(OUT) ? JSON.parse(readFileSync(OUT, 'utf8')) : { labels: {} }
const labels = { ...existing.labels }
const corpus = loadCorpus()

// Drop labels for posts that no longer exist in the corpus.
for (const id of Object.keys(labels)) {
  if (!corpus.some((c) => c.id === id)) delete labels[id]
}

const todo = corpus.filter((c) => c.text.trim() && (force || labels[c.id]?.text !== c.text))
console.log(`${corpus.length} posts in corpus, ${todo.length} to label.`)
for (const c of todo) console.log(`  - ${c.id}`)

if (dryRun) process.exit(0)

if (todo.length > 0) {
  let pipeline
  try {
    ;({ pipeline } = await import('@huggingface/transformers'))
  } catch {
    console.error('\nMissing package. Run this first, then try again:\n  npm install --no-save @huggingface/transformers')
    process.exit(1)
  }
  console.log('\nLoading model (first run downloads about 126 MB)...')
  const classify = await pipeline('text-classification', MODEL, { dtype: DTYPE })

  for (const c of todo) {
    const out = await classify(prepare(c.text), { top_k: null })
    const scores = { negative: 0, neutral: 0, positive: 0 }
    const rows = Array.isArray(out[0]) ? out[0] : out // some versions nest the list
    for (const o of rows) scores[o.label.toLowerCase()] = Number(o.score.toFixed(4))
    const label = Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0]
    labels[c.id] = { text: c.text, label, scores }
    console.log(`${c.id}: ${label}  (neg ${scores.negative}, neu ${scores.neutral}, pos ${scores.positive})`)
  }
}

const sorted = Object.fromEntries(Object.entries(labels).sort(([a], [b]) => a.localeCompare(b)))
writeFileSync(
  OUT,
  JSON.stringify({ model: MODEL, dtype: DTYPE, generatedAt: new Date().toISOString(), labels: sorted }, null, 2) + '\n'
)
console.log(`\nSaved ${Object.keys(sorted).length} labels to lib/neural-labels.json`)

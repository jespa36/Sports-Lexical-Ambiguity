import Link from 'next/link'
import { Container } from '@/components/layout/container'
import { SPORTSTWT_CORPUS } from '@/lib/corpus'

export function HomeHero() {
  const populatedCount = SPORTSTWT_CORPUS.filter(
    (entry) => entry.tweetText.trim().length > 0
  ).length

  const stats = [
    {
      value: `${SPORTSTWT_CORPUS.length} Posts`,
      label: `Real fan tweets (${populatedCount} explained so far)`,
    },
    {
      value: '3 Communities',
      label: 'Soccer, NBA & NFL Twitter',
    },
    {
      value: '4 Types of Slang',
      label: 'Double meanings, flipped words, hidden phrases & mashups',
    },
  ]

  return (
    <section className="relative isolate overflow-hidden border-b border-blue-950 bg-[#0E1E5B] text-white">
      <div aria-hidden="true" className="absolute inset-0 -z-10" />
      <div aria-hidden="true" className="absolute inset-0 -z-10" />

      <Container className="pb-16 pt-20 md:pb-20 md:pt-28">
        <p className="inline-flex items-center gap-2 border-b border-sky-300/50 pb-1 font-mono text-xs font-medium uppercase tracking-widest text-sky-300">
          <span>LING 230 class project</span>
          <span>•</span>
          <span>Sports Twitter</span>
        </p>

        <h1 className="mt-6 max-w-3xl text-4xl font-bold tracking-tight text-white sm:text-6xl">
          Why Computers Misread{' '}
          <span className="text-sky-300">Sports Twitter</span>
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-blue-100">
          Many sentiment and Natural Language Processing tools score each word as good or bad from a dictionary. But sports Twitter operates as its own 
          sociolect, where banter, inside jokes, and the game itself flip what fans actually mean. See how
          it plays out across Soccer, NBA, and NFL Twitter.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/#sociolects"
            className="inline-flex items-center justify-center gap-2 border border-blue-300/60 bg-transparent px-5 py-3 text-sm font-semibold text-white transition hover:border-white hover:bg-white/10"
          >
            What Are Sociolects? ↓
          </Link>
          <Link
            href="/decoder/"
            className="inline-flex items-center justify-center gap-2 border border-blue-300/60 bg-transparent px-5 py-3 text-sm font-semibold text-white transition hover:border-white hover:bg-white/10"
          >
            Browse the Decoder
          </Link>
          <Link
            href="/playground/"
            className="inline-flex items-center justify-center gap-2 border border-white bg-white px-5 py-3 text-sm font-semibold text-[#0E1E5B] transition hover:bg-blue-50"
          >
            Try the Playground →
          </Link>
        </div>

        <dl className="mt-14 grid gap-8 border-t border-blue-800 pt-8 sm:grid-cols-3">
          {stats.map((stat) => (
            <div key={stat.label} className="border-l-2 border-sky-400 pl-4">
              <dd className="font-mono text-2xl font-bold text-white">
                {stat.value}
              </dd>
              <dt className="mt-1 text-sm text-blue-200">{stat.label}</dt>
            </div>
          ))}
        </dl>

        <p className="mt-8 max-w-3xl font-mono text-xs text-blue-300">
          * Work in progress: {populatedCount} of {SPORTSTWT_CORPUS.length} posts explained so far.
          More are added as the project grows.
        </p>
      </Container>
    </section>
  )
}

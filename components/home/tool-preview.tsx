import { Section } from '@/components/layout/section'
import { SPORTSTWT_CORPUS } from '@/lib/corpus'
import { scoreVader } from '@/lib/vader'

const MECHANISMS = [
  'Banter & mock insults: Trash talk that actually shows respect or camaraderie inside a fanbase.',
  'Hints: What fans pick up from the game situation beyond the literal words.',
  'Inside knowledge: Shared match history or player lore that insiders already know.',
  'Where the tool slips: The exact word or phrase that tripped up the basic tool.',
]

export function ToolPreview() {
  const firstPopulated = SPORTSTWT_CORPUS.find(
    (item) => item.tweetText.trim().length > 0
  )

  const sample = firstPopulated ?? {
    community: 'NBA',
    tweetText: 'That step-back three was actually disgusting.',
    targetExpression: 'disgusting',
    vaderBaseline: scoreVader('That step-back three was actually disgusting.'),
    nlpComparison: {
      actualIntent: 'Positive',
      whyNLPFails:
        'A basic sentiment dictionary reads "disgusting" literally instead of catching the NBA fan hype.',
    },
  }

  return (
    <Section id="preview" spacing="lg">
      <div className="grid items-start gap-12 border-t border-slate-300 pt-14 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#0E1E5B]">
            Side-by-Side Comparison
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
            The Tool&rsquo;s Label vs. What Fans Actually Mean
          </h2>
          <p className="mt-5 text-base leading-relaxed text-slate-700">
            The site has two main tools: the Decoder and the Playground. Use them
            to see how VADER, a basic sentiment tool misreads slang and misses what is
            really going on in a post.
          </p>
          <p className="mt-4 text-base leading-relaxed text-slate-700">
            Every post here comes from my collection, and the examples update as
            I add more.
          </p>

          <h3 className="mt-8 font-mono text-xs font-semibold uppercase tracking-widest text-slate-900">
            What Each Post Shows
          </h3>
          <ul className="mt-3 flex flex-col gap-2.5">
            {MECHANISMS.map((item) => (
              <li
                key={item}
                className="flex gap-3 text-sm leading-relaxed text-slate-700"
              >
                <span
                  className="mt-2 size-1.5 shrink-0 bg-[#0E1E5B]"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <figure className="border border-slate-300 bg-slate-50">
          <div className="p-6 md:p-8">
            <p className="font-mono text-xs uppercase tracking-widest text-[#0E1E5B]">
              Example post // {sample.community}
            </p>
            <div className="mt-4 border border-slate-300 bg-white p-6">
              <p className="text-base font-medium text-slate-900">
                &ldquo;{sample.tweetText}&rdquo;
              </p>

              <div className="mt-6 flex flex-col gap-4 border-t border-slate-200 pt-5 sm:flex-row sm:items-center">
                <div className="flex size-24 shrink-0 flex-col items-center justify-center border border-slate-300 bg-slate-100 text-center">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-600">
                    Basic tool says
                  </span>
                  <span className="mt-1 font-mono text-sm font-bold text-slate-900">
                    {sample.vaderBaseline.label}
                  </span>
                </div>
                <div className="text-sm text-slate-700">
                  <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#0E1E5B]">
                    Fans mean: {sample.nlpComparison.actualIntent}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {sample.nlpComparison.whyNLPFails}
                  </p>
                </div>
              </div>
            </div>
            <figcaption className="mt-4 font-mono text-xs text-slate-500">
              Pulled live from the post collection.
            </figcaption>
          </div>
        </figure>
      </div>
    </Section>
  )
}

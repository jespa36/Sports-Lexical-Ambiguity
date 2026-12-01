import Link from 'next/link'
import { Section } from '@/components/layout/section'
import { TARGET_ENTRIES, TARGET_PER_COMMUNITY } from '@/lib/corpus'

const STEPS = [
  {
    num: '01',
    title: `Collect ${TARGET_ENTRIES} Real Fan Posts`,
    term: null,
    text: `${TARGET_PER_COMMUNITY} tweets each from Soccer, NBA, and NFL Twitter, where slang or banter changes what the words seem to say.`,
  },
  {
    num: '02',
    title: 'Compare the Tool vs. the Fans',
    term: null,
    text: 'Put the tool\'s good-or-bad label right next to what fans in that thread actually mean, so the mismatch is easy to spot.',
  },
  {
    num: '03',
    title: 'Name the Language Trick',
    term: 'Pragmatic mechanism',
    text: 'Label what\'s behind the flip: a hint, a joke, shared inside knowledge, or plain banter.',
  },
]

export function MethodBrief() {
  return (
    <Section spacing="md">
      <div className="flex flex-col justify-between gap-6 border-t border-slate-300 pt-12 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#0E1E5B]">
            How It Works
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
            How I Built the Collection
          </h2>
        </div>
        <Link
          href="/method/"
          className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#0E1E5B] underline-offset-4 hover:underline"
        >
          See Full Method →
        </Link>
      </div>

      <ol className="mt-10 grid gap-6 md:grid-cols-3">
        {STEPS.map((step) => (
          <li
            key={step.num}
            className="flex flex-col gap-3 border border-slate-300 bg-white p-6"
          >
            <span className="font-mono text-xs font-bold tracking-widest text-[#0E1E5B]">
              STEP // {step.num}
            </span>
            <h3 className="text-lg font-semibold text-slate-900">
              {step.title}
            </h3>
            {step.term && (
              <p className="-mt-2 font-mono text-[11px] uppercase tracking-wider text-slate-500">
                {step.term}
              </p>
            )}
            <p className="text-sm leading-relaxed text-slate-600">
              {step.text}
            </p>
          </li>
        ))}
      </ol>
    </Section>
  )
}

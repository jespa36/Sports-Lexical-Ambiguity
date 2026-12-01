import { Section } from '@/components/layout/section'

const COMMUNITIES = [
  {
    name: 'Soccer / Futbol Twitter',
    text: 'A global fan community whose club rivalries, match language, and cross-border banter form shared ways of talking.',
  },
  {
    name: 'NBA Twitter',
    text: 'A fast-moving community built around player performance, highlight reactions, trade talk, and well-known running jokes.',
  },
  {
    name: 'NFL Twitter',
    text: 'A football community that treats game moments, coaching decisions, and player nicknames as subjects for instant group banter.',
  },
]

export function SociolectSection() {
  return (
    <Section id="sociolects" labelledBy="sociolects-heading" spacing="lg">
      <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#0E1E5B]">
            Linguistic Framework
          </p>
          <h2
            id="sociolects-heading"
            className="mt-3 text-3xl font-bold tracking-tight text-slate-900"
          >
            What Is a Sociolect?
          </h2>
        </div>
        <div className="text-base leading-relaxed text-slate-700">
          <p>
            A sociolect is a variety of language shaped by a particular social
            group or online community, not mainly by geography. It includes the
            words, expressions, and shared conventions that members recognize.
          </p>
          <p className="mt-4">
            Soccer, NBA, and NFL Twitter overlap, but each also operates with its
            own insider vocabulary and norms for fan banter. Sentiment tools
            trained on standard text often miss those meanings and can systematically
            read community language in the wrong direction.
          </p>
        </div>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {COMMUNITIES.map((community) => (
          <article
            key={community.name}
            className="border-t-2 border-[#0E1E5B] bg-slate-50 p-6"
          >
            <h3 className="text-lg font-semibold text-slate-900">
              {community.name}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {community.text}
            </p>
          </article>
        ))}
      </div>
    </Section>
  )
}

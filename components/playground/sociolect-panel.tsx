'use client'

import { CATEGORY_PLAIN, MECHANISM_PLAIN } from '@/lib/plain-language'
import { useViewMode } from '@/lib/view-mode'
import { Field, PanelShell } from './panel-parts'
import type { CommunityLens, PlaygroundResult } from './types'

/* Right side: how the post reads inside its fan community. Corpus posts only for now. */
export function SociolectPanel({
  result,
  lens,
}: {
  result: PlaygroundResult
  lens: CommunityLens
}) {
  const { isLinguistic, pick } = useViewMode()

  return (
    <PanelShell
      id="sociolect-heading"
      eyebrow={pick('Fans', 'Sociolect')}
      title={pick('How fans read it', 'Community reading')}
    >
      {result.status === 'idle' && (
        <p className="text-sm text-slate-600">
          {pick(
            "For posts I've explained in my collection, this side shows the community, what fans mean, and why the tool gets it wrong.",
            'For annotated corpus posts, this side shows the community, the pragmatic mechanism, what fans mean, and why VADER misreads it.'
          )}
        </p>
      )}

      {result.status === 'matched' && (
        <dl className="flex flex-col gap-3">
          <Field label="Community">{result.entry.community}</Field>
          <Field label={pick('What fans mean', 'Actual intent')}>
            {result.entry.nlpComparison.actualIntent}
          </Field>
          <Field label={pick('Type of slang', 'Category')}>
            {pick(CATEGORY_PLAIN[result.entry.category], result.entry.category)}
          </Field>
          <Field label={pick('Language trick', 'Pragmatic mechanism')}>
            {pick(
              MECHANISM_PLAIN[result.entry.pragmatics.primaryMechanism],
              result.entry.pragmatics.primaryMechanism
            )}
            {result.entry.pragmatics.secondaryMechanisms &&
              result.entry.pragmatics.secondaryMechanisms.length > 0 &&
              ` (also: ${result.entry.pragmatics.secondaryMechanisms
                .map((m) => pick(MECHANISM_PLAIN[m], m))
                .join(', ')})`}
          </Field>
          <Field label={pick('What it means to fans', 'Meaning in the community')}>
            {isLinguistic
              ? result.entry.sociolectMeaning
              : (result.entry.casual?.summary ?? result.entry.sociolectMeaning)}
          </Field>
          <Field label={pick('Why the tool gets it wrong', 'Why VADER misreads it')}>
            {isLinguistic
              ? result.entry.nlpComparison.whyNLPFails
              : (result.entry.casual?.whyToolFails ?? result.entry.nlpComparison.whyNLPFails)}
          </Field>
          {isLinguistic && (
            <div className="border-t border-slate-300 pt-3">
              <details>
                <summary className="cursor-pointer text-sm font-medium text-[#0E1E5B]">
                  Full pragmatic analysis
                </summary>
                <p className="mt-2 text-sm leading-relaxed text-slate-800">
                  {result.entry.pragmatics.analysis}
                </p>
              </details>
            </div>
          )}
        </dl>
      )}

      {result.status === 'unmatched' && (
        <dl className="flex flex-col gap-3">
          <Field label={pick('Community', 'Community lens')}>
            {lens === 'All'
              ? pick('None picked (all three)', 'None selected (all three communities)')
              : lens}
          </Field>
          <Field label={pick('How fans read it', 'Community reading')} planned>
            {pick(
              "This post isn't in my collection yet, so there's no fan reading to show. For now, compare the tool's score with your own read as a fan.",
              'This post is not in the annotated corpus. Automated community reading is a planned extension. For now, compare the VADER score on the left with your own read as a fan.'
            )}
          </Field>
          {isLinguistic && (
            <Field label="Pragmatic mechanism" planned>
              Automated detection of the pragmatic mechanism (for example banter, implicature, or
              in-group signaling) is planned. It is not part of the current tool.
            </Field>
          )}
        </dl>
      )}
    </PanelShell>
  )
}

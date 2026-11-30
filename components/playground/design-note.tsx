'use client'

import { useViewMode } from '@/lib/view-mode'
import { LABEL } from './panel-parts'

/* Plain explanation of the view plus the open design question. Wording follows the Casual / Linguistic toggle. */
export function DesignNote() {
  const { pick } = useViewMode()

  return (
    <section aria-labelledby="design-note-heading" className="grid border border-slate-300 bg-white md:grid-cols-2">
      <div className="border-b border-slate-300 p-4 md:border-b-0 md:border-r">
        <p className={LABEL}>About this view</p>
        <h2 id="design-note-heading" className="mt-1 text-base font-bold text-slate-900">
          {pick('See how a basic tool reads a sports post', 'Test how VADER reads a sports post')}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-800">
          {pick(
            'VADER is a basic sentiment tool. It gives each word a good-or-bad score from a dictionary and adds them up. Type any sports post, or pick a preset, to see what it says and which words drove the score.',
            'VADER is a standard rule-based sentiment tool that scores text using a dictionary of words with preset valences. Type any sports post, or pick a preset, to see its label, its compound score from -1 to +1, and the dictionary words that produced it.'
          )}
        </p>
        <p className="mt-2 text-sm leading-relaxed text-slate-800">
          {pick(
            "Then compare that with what fans actually mean. For posts I've explained in my collection, the right side shows how the community reads it and why the tool misses. For any other post, that side isn't built yet, so check the score against your own read as a fan.",
            'Then compare that baseline with how fans actually interpret the post. For annotated corpus posts, the right side shows the community reading and why VADER misses it. For any other post, the community reading is Planned, so check the VADER score against your own read as a fan.'
          )}
        </p>
      </div>

      <div className="p-4">
        <p className={LABEL}>{pick('Open question', 'Open design question')}</p>
        <h2 className="mt-1 text-base font-bold text-slate-900">
          {pick('How far can a small slang list go?', 'How far can a small slang lexicon go?')}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-800">
          {pick(
            "Can a short hand-built list of sports slang help the tool read posts that people type in themselves? The bottom panel tries this with a small list, and you can compare it with the basic tool. It only knows the slang on the list.",
            'Automated community and pragmatic decoding is Planned. As a first test, the bottom panel runs a small hand-built sports slang list as a rewrite step before standard VADER. How far could a list like this go on posts that people type themselves, and where does it stop working?'
          )}
        </p>
        <p className="mt-2 text-sm leading-relaxed text-slate-800">
          {pick(
            "A list can flag slang and show the meanings a word can have, but it can't pick the right one on its own. That depends on who the post is about, what's happening in the game, and which community is talking. Showing where that extra context is needed is part of the point of this page.",
            'A lexicon can flag candidate terms and list the readings each one can have. It cannot choose the right reading alone, because that depends on who the post is about, what is happening in the game, and which community is speaking. Where that broader game and pragmatic context is still required is part of what this view is meant to show.'
          )}
        </p>
      </div>
    </section>
  )
}

import { SPORTSTWT_CORPUS, TARGET_ENTRIES, TARGET_PER_COMMUNITY } from '@/lib/corpus'
import { TUNED_RULE_COUNT } from '@/lib/vader-tuned'

export function RationaleEssay() {
  return (
    <article className="mx-auto max-w-4xl space-y-12 px-6 py-12">
      {/* Top Overview Bar */}
      <div className="grid grid-cols-1 gap-6 border-y border-slate-200 py-6 md:grid-cols-2">
        <div>
          <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Option 2 Public Facing Artifact
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-700">
            Interactive Next.js website hosted on GitHub Pages, paired with this
            rationale essay and presentation.
          </p>
        </div>

        <div>
          <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Communities &amp; Baseline Tested
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-700">
            NBA, NFL, and Soccer/Fútbol Twitter posts tested against VADER
            sentiment scoring in the browser.
          </p>
        </div>
      </div>

      {/* 1. Artifact Description */}
      <section className="space-y-6">
        <header>
          <span className="font-mono text-xs uppercase tracking-wider text-emerald-700">
            // Artifact Description
          </span>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
            Artifact Description
          </h2>
        </header>

        <div className="space-y-4 text-base leading-relaxed text-slate-700">
          <h3 className="text-lg font-semibold text-slate-900">
            Project Overview
          </h3>
          <p>
            Earlier this semester we talked about lexical ambiguity and I immediately saw the connection of how this occurs frequently on Sports Twitter. Words like &ldquo;cook,&rdquo;
            &ldquo;sell,&rdquo; and &ldquo;fried&rdquo; don&rsquo;t mean the
            same thing during a live game as they do in other contexts, they depend on other factors such as 
            who is posting, who they&rsquo;re talking to, and what just happened
            on the field or court. I created{" "}
            <strong className="font-semibold text-slate-900">
              Sports-Lexical-Ambiguity
            </strong>{" "}
            on GitHub Pages to really get a deeper look into Sports Twitter discourse, specifically I compare how NBA, NFL, and Soccer/Fútbol Twitter
            communities use these terms and to show where standard sentiment
            tools misread them. 
          </p>

          <h3 className="pt-2 text-lg font-semibold text-slate-900">
            Architecture &amp; Components
          </h3>
          <p>
            The site is split into four main views so visitors can go from
            quick examples to testing their own posts and checking the data
            behind them:
          </p>
          <ul className="list-disc space-y-2 pl-5">
            <li>
              <strong className="font-semibold text-slate-900">
                Landing Page (/):
              </strong>{" "}
              Shows the main contrast between literal dictionary meanings and
              how fans actually talk across the three leagues.
            </li>
            <li>
              <strong className="font-semibold text-slate-900">
                Sociolect Decoder (/decoder/):
              </strong>{" "}
              Breaks down real posts side-by-side, comparing standard word
              definitions against fan intent, word patterns, and social
              context.
            </li>
            <li>
              <strong className="font-semibold text-slate-900">
                Sentiment Playground (/playground/):
              </strong>{" "}
              Lets visitors pick sample tweets or paste their own sports posts and compare them with standard VADER, 
              a slang-adapted version that rewrites a short list of sports terms before giving a score. The preset post examples also display
              a precomputed Twitter-trained neural model (RoBERTa) as an extra comparison.
            </li>
            <li>
              <strong className="font-semibold text-slate-900">
                Corpus Findings &amp; Methodology (/findings/ &amp; /method/):
              </strong>{" "}
              Lays out how the posts were tagged, where VADER missed the mark in
              the current corpus, and how the data is structured.
            </li>
          </ul>
        </div>
      </section>

      {/* 2. Intellectual Context & Disciplinary Grounding */}
      <section className="space-y-6 border-t border-slate-200 pt-10">
        <header>
          <span className="font-mono text-xs uppercase tracking-wider text-emerald-700">
            // Intellectual Context &amp; Disciplinary Grounding
          </span>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
            Intellectual Context &amp; Disciplinary Grounding
          </h2>
        </header>

        <div className="space-y-4 text-base leading-relaxed text-slate-700">
          <h3 className="text-lg font-semibold text-slate-900">
            Problem / Phenomenon Addressed
          </h3>
          <p>
            Sports fans will often use familiar words in ways that are different from their everyday meanings.
            During games, for example, calling a player "cold" or saying they are "cooking" can express praise. Outside that shared context and in-group knowledge, those words
            could be interpreted much differently. This helps explain why general sentiment tools misread
            a post&rsquo;s tone. This project examines the gap between the words a post contains and the meaning that fans intend.
          </p>

          <h3 className="pt-2 text-lg font-semibold text-slate-900">
            Why this Format
          </h3>
          <p>
            As a Computer Science and Linguistics major, I chose this project because it gave me the opportunity
            to connect the two fields and learn through hands-on work. Building
            the site has deepened my understanding of sports discourse. Its
            interactive format lets visitors test posts, compare sentiment
            scores with fan intent, and see mismatches firsthand, something a
            traditional essay can describe but not demonstrate as directly.
            Hosting the site and dataset on GitHub also lets visitors explore
            how the project works.
          </p>

          <h3 className="pt-2 text-lg font-semibold text-slate-900">
            Academic Grounding &amp; Research
          </h3>
          <h3 className="pt-2 text-lg font-semibold text-slate-900">
            Literal Baseline Bias in Sports Discourse
          </h3>
          <p>
            Standard sentiment analysis models like VADER evaluate text primarily through 
            static word polarity and context-stripped lexicons (Hutto & Gilbert, 2014), much as readers outside a community default to standard dictionary meanings. 
            Online sports discourse exposes the limits of both approaches. After a player does something impressive, fans often post terms such as "cold" or "cooking" to signal high praise, even though standard English treats these words as negative or neutral. 
            A lexicon-based classifier processes surface text without pragmatic context, so it misclassifies these tokens, while group members understand the intended meaning through conversational implicature, 
            the gap between what is literally said and what is implicated (Grice, 1975). They also rely on stancetaking, where speakers evaluate something and position themselves with others in the group (Du Bois, 2007).
          </p>
          <p>
            This relates to the broader constraint in NLP where standard models are trained primarily on formal, edited text and struggle with the rapidly evolving online vernacular (Eisenstein, 2013), 
            which can make their outputs unreliable for the communities involved.
          </p>
          <h3 className="pt-2 text-lg font-semibold text-slate-900">
            Linguistic &amp; NLP Grounding
          </h3>
          <p>
            To apply these linguistic frameworks directly, I organized the site around a two level annotation scheme
            designed to isolate the exact spots where a literal reading breaks down. At the lexical level each post
            is categorized by the specific mechanism that is driving the shift, such as lexical ambiguity (polysemy), valence inversion,
            multi-word expressions (Sag et al., 2002), and morphological blends. This categorized the exact structures that cause static word lists to fail.
            At the discourse level, each entry records the underlying pragmatic function, including implicature,
            speech acts, presupposition, and in-group signaling. These mechanisms show how posts signal community belonging or criticize teams and players. From there, the interface
            turns this framework into direct comparisons. The Decoder section places the literal reading side by side with the community interpretation while the Playground contrasts
            VADER's baseline score against a slang-adapted version to make the gap more visible. Instead of treating these classifications as statistical noise,
            the project centers them as the main focus of analysis, documenting when a literal reading fails and the linguistic mechanisms explaining why. 
          </p>

          <h3 className="pt-2 text-lg font-semibold text-slate-900">
            Core Goals
          </h3>
          <p>
            In the end, visitors should walk away seeing that sports fan talk
            isn&rsquo;t just random slang—each community follows shared rules
            that insiders understand right away. By pairing linguistic tags with
            live VADER scores, the site also gives students a clear look at why
            simple dictionary lookups miss real human context.
          </p>
        </div>
      </section>

      {/* 3. User's Manual (or End-User Guide) */}
      <section className="space-y-6 border-t border-slate-200 pt-10">
        <header>
          <span className="font-mono text-xs uppercase tracking-wider text-emerald-700">
            // User&apos;s Manual
          </span>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
            User&apos;s Manual (End-User Guide)
          </h2>
        </header>

        <div className="space-y-4 text-base leading-relaxed text-slate-700">
          <h3 className="text-lg font-semibold text-slate-900">
            Target Audience
          </h3>
          <p>
            The primary audience is targeted towards sports fans, especially those who are already part of NBA,
            NFL, and Soccer/Fútbol Twitter communities but also includes anyone interested in sports discourse, as
            well as Computer Science and Linguistics students interested in NLP.
          </p>

          <h3 className="pt-2 text-lg font-semibold text-slate-900">
            How to Use
          </h3>
          <ol className="list-decimal space-y-2 pl-5">
            <li>
              <strong className="font-semibold text-slate-900">
                Open the Sociolect Decoder:
              </strong>{" "}
              Filter posts by league (NBA, NFL, Soccer/Fútbol) or linguistic
              category to compare literal word meanings against what fans
              actually mean.
            </li>
            <li>
              <strong className="font-semibold text-slate-900">
                Test Posts in the Playground:
              </strong>{" "}
              Click any sample tweet or type your own post into the box
              then press Compare to see standard VADER&rsquo;s score next to the slang-adapted score. Typed posts
              get both VADER score readings but only the preset posts show the Twitter-trained model&rsquo;s reading.
            </li>
            <li>
              <strong className="font-semibold text-slate-900">
                Check Findings &amp; Methodology:
              </strong>{" "}
              Visit the Findings and Method pages to see how often VADER misses
              the mark in the current corpus and how each post is formatted in
              TypeScript.
            </li>
          </ol>

          <h3 className="pt-2 text-lg font-semibold text-slate-900">
            Potential Adaptations
          </h3>
          <p>
            In an introductory linguistics or NLP class, an instructor could use
            the Playground during a live activity so students can paste slang
            from their own online communities and see firsthand whether a tool
            fails because a word is missing from its list or because the context
            flips its meaning.
          </p>
        </div>
      </section>

      {/* 4. Limitations and Future Directions */}
      <section className="space-y-6 border-t border-slate-200 pt-10">
        <header>
          <span className="font-mono text-xs uppercase tracking-wider text-emerald-700">
            // Limitations &amp; Future Directions
          </span>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
            Limitations and Future Directions
          </h2>
        </header>

        <div className="space-y-4 text-base leading-relaxed text-slate-700">
          <h3 className="text-lg font-semibold text-slate-900">
            Impact &amp; Strengths
          </h3>
          <p>
            Running VADER directly in the browser against real NBA, NFL, and
            Soccer/Fútbol posts makes the problem easy to see: visitors can
            watch where a standard dictionary returns a flat neutral score
            because it doesn&rsquo;t recognize a term, versus where it actively
            gets the emotion backwards.
          </p>

          <h3 className="pt-2 text-lg font-semibold text-slate-900">
            Current Limitations
          </h3>
          <ol className="list-decimal space-y-2 pl-5">
            <li>
              <strong className="font-semibold text-slate-900">Corpus size:</strong>{" "}
              The current corpus contains {SPORTSTWT_CORPUS.length} tagged posts
              and is still growing toward a minimum of {TARGET_ENTRIES} posts (
              {TARGET_PER_COMMUNITY} per league).
            </li>
            <li>
              <strong className="font-semibold text-slate-900">Annotation scope:</strong>{" "}
              Pragmatic and discourse analyses are available only for posts in
              the annotated corpus. For other user submitted posts, the
              Playground calculates sentiment scores but cannot automatically
              infer community specific intent, implicature, or other pragmatic
              cues.
            </li>
            <li>
              <strong className="font-semibold text-slate-900">Conversation context:</strong>{" "}
              The Playground analyzes posts without their surrounding reply
              threads, rivalries, or other conversational cues, limiting its
              ability to interpret sarcasm and inside jokes.
            </li>
            <li>
              <strong className="font-semibold text-slate-900">Neural model availability:</strong>{" "}
              Neural readings for the preset posts were generated offline with a Twitter-trained model (twitter-roberta-base-sentiment-latest) 
              and are shown as an extra reference. It would be possible to run the model live in the browser, but that would require around a 126 MB download. The model also only 
              labels posts as Positive, Neutral, or Negative, so it cannot match the Sarcastic/Banter intent in the annotated corpus.
            </li>
          </ol>

          <h3 className="pt-2 text-lg font-semibold text-slate-900">
            Future Extensions
          </h3>
          <ol className="list-decimal space-y-2 pl-5">
            <li>
              <strong className="font-semibold text-slate-900">Expand the corpus:</strong>{" "}
              Grow the dataset to {TARGET_ENTRIES} balanced posts across all
              three leagues, then test the sports slang rules (about{" "}
              {TUNED_RULE_COUNT}) on posts they were not written from.
            </li>
            <li>
              <strong className="font-semibold text-slate-900">Automate pragmatic analysis:</strong>{" "}
              With further study of machine-learning methods, I plan to explore building
              a tool or bot that can identify pragmatic and discourse patterns beyond
              the annotated corpus. This would require learning how to train and
              evaluate a model for context-dependent language.
            </li>
            <li>
              <strong className="font-semibold text-slate-900">Add conversation context:</strong>{" "}
              Do further research and development to incorporate reply threads, rivalries, and
              other conversational cues to better interpret sarcasm and inside
              jokes.
            </li>
            <li>
              <strong className="font-semibold text-slate-900">Explore a lighter neural model:</strong>{" "}
              Look into and test other, lighter neural models that could be run live in the browser.
            </li>
          </ol>
        </div>
      </section>

      {/* 5. AI Transparency Statement */}
      <section className="space-y-6 border-t border-slate-200 pt-10">
        <header>
          <span className="font-mono text-xs uppercase tracking-wider text-emerald-700">
            // AI Transparency Statement
          </span>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
            AI Transparency Statement
          </h2>
        </header>
        <div className="space-y-4 text-base leading-relaxed text-slate-700">
          <h3 className="text-lg font-semibold text-slate-900">
            Initial Research &amp; Model Discovery
          </h3>
          <p>
            When I first started planning the site, I used AI to check for
            existing NLP repositories or pretrained sentiment models built for
            social media slang, which pointed me toward Cardiff NLP&rsquo;s
            Twitter-trained RoBERTa model (
            <em className="italic">twitter-roberta-base-sentiment-latest</em>).
          </p>
          <p>
            <strong className="font-semibold text-slate-900">Example prompt:</strong>{" "}
            &ldquo;Are there any existing NLP repositories or pretrained
            sentiment models trained on sports Twitter slang?&rdquo;
          </p>
          <h3 className="pt-2 text-lg font-semibold text-slate-900">
            Technical Debugging &amp; Code Assistance
          </h3>
          <p>
            I used AI to help for debugging purposes while setting up the Next.js
            site skeleton and wiring VADER and RoBERTa into the Playground,
            alongside GitHub Copilot to fix minor typos in my code. It explained how the VADER library
            and the Hugging Face RoBERTa model (run offline through Transformers.js) work, helped me debug and troubleshoot errors I was getting such as 
            the script that generates the RoBERTa labels offline and the component that displays them.
          </p>
          <p>
            <strong className="font-semibold text-slate-900">Example prompt:</strong>{" "}
            &ldquo;I&rsquo;m getting a runtime error trying to run inference
            with twitter-roberta-base-sentiment-latest in my frontend, what is
            causing this mismatch?&rdquo;
          </p>
          <h3 className="pt-2 text-lg font-semibold text-slate-900">
            Reflection
          </h3>
          <p>
            Working through this project gave me hands-on practice connecting sociolinguistic concepts like implicature, stancetaking, 
            and lexical ambiguity directly to how NLP models evaluate real social media posts. Going in, I expected AI tools to speed up the technical implementation, 
            and they worked well for helping me wire VADER and RoBERTa into the site, troubleshooting runtime errors. With this being said, a major limitation I ran into was source hallucination,
            AI would occasionally suggest academic sources and claim they supported a specific point, only for me to fact-check the papers myself and realize they didn't match what was being described. I knew this was an issue AI tools have, so I was already manually verifying every citation, but I found that prompting the AI in specific ways reduced the hallucination rate.
            In the end, AI worked best as a technical coding assistant and editor rather than a reliable research source.
          </p>
        </div>
      </section>

      {/* 6. References (APA) */}
      <section className="space-y-4 border-t border-slate-200 pt-10">
        <header>
          <span className="font-mono text-xs uppercase tracking-wider text-emerald-700">
            // References
          </span>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
            References (APA)
          </h2>
        </header>

        <div className="space-y-3 pl-6 -indent-6 text-sm leading-relaxed text-slate-700">
          <p>
            Cardiff NLP. (2022).{" "}
            <em className="italic">twitter-roberta-base-sentiment-latest</em>{" "}
            [Computer software]. Hugging Face.{" "}
            <a
              href="https://huggingface.co/cardiffnlp/twitter-roberta-base-sentiment-latest"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2"
            >
              https://huggingface.co/cardiffnlp/twitter-roberta-base-sentiment-latest
            </a>
          </p>
          <p>
            Du Bois, J. W. (2007). The stance triangle. In R. Englebretson
            (Ed.),{" "}
            <em className="italic">
              Stancetaking in discourse: Subjectivity, evaluation, interaction
            </em>{" "}
            (pp. 139–182). John Benjamins Publishing Company.{" "}
            <a
              href="https://doi.org/10.1075/pbns.164.07du"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2"
            >
              https://doi.org/10.1075/pbns.164.07du
            </a>
          </p>
          <p>
            Eisenstein, J. (2013). What to do about bad language on the
            internet. In{" "}
            <em className="italic">
              Proceedings of the 2013 Conference of the North American Chapter of
              the Association for Computational Linguistics: Human Language
              Technologies
            </em>{" "}
            (pp. 359–369). Association for Computational Linguistics.{" "}
            <a
              href="https://aclanthology.org/N13-1037.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2"
            >
              https://aclanthology.org/N13-1037.pdf
            </a>
          </p>
          <p>
            Eskandary, N. (2018). <em className="italic">vader-sentiment</em>{" "}
            (Version 1.1.3) [Computer software]. GitHub.{" "}
            <a
              href="https://github.com/vaderSentiment/vaderSentiment-js"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2"
            >
              https://github.com/vaderSentiment/vaderSentiment-js
            </a>
          </p>
          <p>
            Grice, H. P. (1975). Logic and conversation. In P. Cole &amp; J. L.
            Morgan (Eds.),{" "}
            <em className="italic">Syntax and semantics: Vol. 3. Speech acts</em>{" "}
            (pp. 41–58). Academic Press.
          </p>
          <p>
            Hugging Face. (n.d.). <em className="italic">Transformers.js</em>{" "}
            [Computer software]. GitHub.{" "}
            <a
              href="https://github.com/huggingface/transformers.js"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2"
            >
              https://github.com/huggingface/transformers.js
            </a>
          </p>
          <p>
            Hutto, C., &amp; Gilbert, E. (2014). VADER: A parsimonious
            rule-based model for sentiment analysis of social media text.{" "}
            <em className="italic">
              Proceedings of the International AAAI Conference on Web and Social
              Media, 8(1)
            </em>
            , 216–225.{" "}
            <a
              href="https://doi.org/10.1609/icwsm.v8i1.14550"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2"
            >
              https://doi.org/10.1609/icwsm.v8i1.14550
            </a>
          </p>
          <p>
            Loureiro, D., Barbieri, F., Neves, L., Espinosa Anke, L., &amp;
            Camacho-Collados, J. (2022). TimeLMs: Diachronic language models
            from Twitter.{" "}
            <em className="italic">
              Proceedings of the 60th Annual Meeting of the Association for
              Computational Linguistics: System Demonstrations
            </em>
            , 251–260.{" "}
            <a
              href="https://doi.org/10.18653/v1/2022.acl-demo.25"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2"
            >
              https://doi.org/10.18653/v1/2022.acl-demo.25
            </a>
          </p>
          <p>
            Sag, I. A., Baldwin, T., Bond, F., Copestake, A., &amp; Flickinger,
            D. (2002). Multiword expressions: A pain in the neck for NLP. In A.
            Gelbukh (Ed.),{" "}
            <em className="italic">
              Computational linguistics and intelligent text processing
              (CICLing 2002)
            </em>{" "}
            (pp. 1–15). Springer.{" "}
            <a
              href="https://doi.org/10.1007/3-540-45715-1_1"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2"
            >
              https://doi.org/10.1007/3-540-45715-1_1
            </a>
          </p>
        </div>
      </section>
    </article>
  );
}
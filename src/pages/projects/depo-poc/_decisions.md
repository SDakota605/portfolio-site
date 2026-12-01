The [case study](/projects/depo-poc) describes the tool as built. This page is how it got that way. I planned it the way I'd run a client engagement: five planning rounds (problem and users, data, architecture, evals and guardrails, UX and demo), a skeptical review of my own plan, then a scope lock. After the lock, any change had to be written down with what triggered it and what it cost. Every decision has an ID (D-1 to D-53, deviations DL-1 to DL-8); the ones below are the ones that shaped the product.

## The product changed before any code

**I started with the wrong product.** The first plan was a page:line deposition summary plus the three to five controlling cases for each issue, for an employment case in Florida federal court (D-6, D-11, D-12). Linking summaries to precedent was something no competitor I checked described, and it showed retrieval depth.

**Discovery moved it.** Asked what the job actually is, the answer was: the main points of a case, what each side's witnesses said about each, and where they conflict, with a cite for every line. Case law was not part of it, and doing it well was judged unbuildable in the time. So the unit became one case and all its depositions, summarized into at most 30 comparative lines, and case-law attachment moved to v2 (D-29, D-30, DL-3). That one change also removed the retrieval stack the case-law feature needed (DL-4), which saved an estimated 15–20 hours.

**The data decided the case.** Finding a public employment deposition was the hardest step in the plan; I set a kill date for it (D-22). The UCSF Industry Documents Library had what the employment dockets didn't: full transcripts, several from the same case, with catalog metadata saying who each witness testified for. The demo moved to *Minnesota v. Philip Morris* (1997–98) and the employment case was dropped (D-42). The app still takes any transcript in the archive's format.

## Trust is designed in, not checked at the end

**A citation can only point at testimony that exists.** Each transcript goes to Claude as one block per question and answer, with citations switched on. A citation comes back as a block, never as free text, so it lands on a real turn by construction; code maps the block to page and line and checks the quote is in it (D-19).

**That made the obvious metric useless.** If citations are valid by construction, "page:line accuracy" reads 100% forever. The review caught this, and the metric became *citation support*: does the cited testimony actually support the statement? It is judged by a different model from the one that wrote the statement, plus a sample I check by hand (D-28).

**The check is a product feature.** Every position is judged supported, partial or unsupported before a reviewer sees it. Flags inform; they never delete anything (D-32, D-45). What gates the export is a human decision on every point, and every step writes to an audit log with the model, a hash of the prompt, tokens, cost and the raw reply (D-47). That maps to the duties in ABA Formal Opinion 512: verify the output, and supervise the tool like an assistant.

**The judge was chosen by measurement.** The plan was Opus 5.5 against a model from another vendor. I decided not to pay for a second AI vendor account, so the bake-off became Opus 5.5 against Haiku 5.5, with a tie going to the cheaper Haiku (D-46). On 32 positions I checked by hand, Opus agreed with me 30 times and Haiku 23; Haiku passed 7 of the 12 statements I'd marked partial, which is the costly direction. Opus stays. Two caveats are stated wherever the number appears: cross-vendor independence is untested, and I revised 10 labels after reading Opus's reasoning, so its 94% is partly measured against labels it shaped.

## What a skeptical review of my own plan changed

After three rounds I reviewed the plan as if someone else had written it. Twelve findings; the high-severity ones:

| Finding | Fix |
|---|---|
| The "fully local" profile couldn't do what the README would promise: summarization depends on Claude's citations, and local models have no equivalent | The local profile covers merge, tagging and embeddings only; extraction is Claude-only, and the README says why (D-21, DL-1) |
| The plan was built on data not yet found | A kill date for finding transcripts, and data work started immediately (D-22) |
| One metric would always read 100% | Citation support, judged independently, as above (D-28) |
| The scope didn't fit 60–90 hours: a custom TypeScript UI alone was 15–20 | Server-rendered templates with HTMX, one eval framework, a demoable core by week 3 (D-23, DL-2) |

Medium findings changed the demo: anyone can open the pre-computed summaries without logging in, and only running a new case is gated, because it costs real API calls (D-24); and names are pseudonymized in the public view even though the transcripts are public record (D-25).

## What changed during the build

Recorded in the deviation log as they happened:

- **The judge needed the question** (DL-6). On the real transcripts a cited answer is often one line, "Under pharmacologically objective criteria, no.", which can't be judged without the question it answers. The judge's context now starts at the question, and later each line was labeled with who speaks it, so a lawyer reading back an answer no longer looks like testimony.
- **A witness can contradict themselves** (DL-7). The planted-contradiction set scored 0 of 16 at first: the merge kept one position per side, so a witness's two conflicting answers collapsed into one. A conflict can now hold both answers, earlier and later. The set went to 16 of 16.
- **The archive refuses scripted downloads** (DL-8). Its terms ask not to be scraped, so the app doesn't spoof a browser or retry. Import stores the catalog record and the reviewer downloads the file from the archive's page and uploads it, one extra manual step per deposition.
- **The answer key was drafted by a model, not by me** (amends D-44). The plan had me hand-label 50 points. I'm not a lawyer and my labels wouldn't be ground truth either, so Claude Opus drafted the key from the full testimony, every quote was checked word for word against the transcript (12 of 91 failed and were dropped), and I reviewed each point. Because a model wrote it, two references no model wrote now check it: the UCSF catalogers' descriptions of each deposition and the points the lawyers pressed at trial.
- **Two improvements were measured and not kept.** Scaling extraction to transcript length and ranking by importance before the 30-line cut both looked right. Over five runs neither moved the summary beyond run-to-run noise, so neither shipped. The binding limit is the 30-line cap itself.

## What I'd revisit

- **Cross-vendor judging.** A judge from the same vendor as the writer may share its blind spots. The code for a second-vendor candidate is still wired in, off by default.
- **The manual baseline.** The time-saved figure uses my own timing, reported as a range beside the published 8+ hours, not a paralegal's (DP09 F10).
- **Conflict recall on the real case.** The answer key has 8 disagreements and the summary catches 2. Contradictions planted in synthetic transcripts are caught every time; real ones, spread across volumes and phrased differently, are the harder problem and the next one.

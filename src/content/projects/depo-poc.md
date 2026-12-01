---
title: depo-poc
area: AI · Legal
path: ~/projects/depo-poc
tags: [ai]
status: Shipped
featured: true
order: 1
blurb: Deposition transcripts in, a 30-line summary out. Every line cited to page and line, checked by a second model, approved by a reviewer before export.
shows: client-style scoping, LLM citations and evals, guardrails for a regulated industry
stack: Claude API · FastAPI · Postgres + pgvector · DeepEval
shot: APP SCREENSHOT · AT LAUNCH
image: /images/depo-poc-public-summary.webp
imageAlt: "The depo-poc public summary for State of Minnesota v. Philip Morris Inc.: the parties, with witnesses shown as Witness A, B and C, then point 1, a conflict on whether nicotine is addictive, with the judge's Supported verdict."
caseStudy: true
demo: https://depo.blakereimnitz.com/public   # the public, read-only summaries; everything else is behind Cloudflare Access
---

## The engagement

A litigation team gets a 300-page deposition and needs to know what it says, what the other side will do with it, and where the witness contradicted the record. Done by hand that takes a paralegal most of a day, and nothing in the result is trusted without a page and line to check it against. The tool is for any lawyer or paralegal who has to do that work, at a firm of any size.

I scoped and built it the way I'd run it for a client, drawing on four years building automation and analytics for Johnson & Johnson, JPMorgan and Bristol Myers Squibb. How the scope was set is on the [decisions page](/projects/depo-poc/decisions); this page is the design as built, not the history.

## What I built

Give it the depositions from a case and get back a summary a paralegal can approve in minutes: the main points, what each side said about each, and where they conflict. Every row is an issue, a quote from each side with its page and line in the transcript, and a status: **Conflict** (the sides disagree), **Confirmed** (they agree), **Gap** (only one side addressed it) or **Admission** (a witness conceded a point against their own side). The whole summary fits in 30 lines.

*Minnesota v. Philip Morris Inc.* (D. Minn., 1997). Witnesses: Richard Hurt, M.D. (Mayo Clinic physician, plaintiff expert); Cathy Ellis, Ph.D. (Philip Morris, SVP Research and Development, defense, two volumes); Bennett LeBow (Liggett Group, defense, two volumes).

| # | Issue | Plaintiff says | Defense says | Status | Check |
|---|---|---|---|---|---|
| 1 | Whether nicotine produces dependence or addiction | "The vast majority of smokers in this state continue to use cigarettes because of nicotine." `Hurt 627:18` | Asked whether Philip Morris believes nicotine can produce dependence or addiction: "Under pharmacologically objective criteria, no." `Ellis vol. 2, 441:10` | Conflict | Both supported |
| 7 | Public statements versus internal knowledge | "What they said publicly does not match up with what they talked about internally." `Hurt 524:15` | On a 1968 Tobacco Institute statement: "No, I do not believe it to be a truthful statement." `LeBow vol. 2, 364:18` | Confirmed | Supported; partial |
| 9 | Smoking and lung cancer causation | — | "As a scientist, absent a animal model, absent an understanding of the mechanism, I have to say I don't know." `Ellis vol. 1, 135:2` | Gap | Supported |
| 25 | Access to Liggett's scientific information | — | "I at all times had access to everything, if I wanted it." `LeBow vol. 1, 130:7` | Admission | Supported |

<p class="note">Four of the 30 points from run 1 on the Set A depositions, the run the real-case numbers below come from. Quotes are the witness's words as cited; the Check column is the second model's verdict on whether the cited lines support each side's statement. In the app each cite opens the transcript at that line, and supporting testimony sits folded under its point so the main view stays short.</p>

It works on one deposition or several from the same case. With one, it sets the witness's answers against what counsel put to them and flags internal inconsistencies. With several, it compares sides. Before a reviewer sees anything, a second model reads every statement against its cited lines and marks it supported, partial or unsupported; unsupported statements are flagged, never dropped. The reviewer approves, edits or rejects each point, and nothing is exported to the firm's file (Word or PDF) until every point is approved.

**Ask the record.** Each case also has a chat panel. Ask a question in plain language ("when did she say the letter was sent?") and the answer comes back with the same page:line citations, retrieved from the case's transcripts and nothing else.

It doesn't attach case law, draw legal conclusions, or judge credibility. Those stay with the attorney.

## How it works

1. **Import.** Transcripts from the UCSF archive; its catalog metadata fills in each witness's side and role.
2. **Extract.** Each transcript goes to Claude as a document split into one block per question and answer, and Claude returns the main points with citations that point at those blocks. A citation can only land on testimony that exists, because the block is the unit it cites; the code maps the block back to page:line.
3. **Merge and check.** The points from every witness are grouped by issue into one position per side, capped at 30 lines, then run through the hallucination check.
4. **Review.** Approve, edit or reject each point; every step is written to an audit log, and export unlocks only when everything is approved.

The demo has two doors. Anyone can open the pre-computed summaries and click through to the transcripts. Running a new case needs a login, because each run costs real API calls. The transcripts are public court records: depositions from *Minnesota v. Philip Morris* (1997–98) held by the UCSF Industry Documents Library. You can import more from the archive inside the app: search by case or witness, pick the depositions, and the archive's own metadata fills in each witness's side and role.

**Stack:** Python, FastAPI, Postgres, Claude API, Docker Compose, Caddy, Cloudflare Tunnel and Access, DeepEval, GitHub Actions. Mine: the transcript parser, the block-to-page:line mapping, the merge and status logic, the hallucination-check pipeline, the review UI, the audit log, the archive importer and the eval set.

<details>
<summary>Stack and pipeline detail</summary>

**Five steps under the three stages.** (1) Extract points per transcript with Claude's custom-content citations. (2) Map each citation's block index to page:line and verify the span exists. Transcripts can be complete or the excerpts a party filed with the court; excerpts keep their original page numbers, and a cite into a missing range fails and is flagged. (3) Merge points across witnesses in one structured-output call that groups by issue, assigns a position per side, sets a status and enforces the 30-line cap. (4) Hallucination check: a different model than the generator reads each position with its cited lines and returns supported, partial or unsupported with reasoning. (5) Flag every position that is not judged supported or has a cite that failed, and order conflicts first.

**Why one block per Q/A turn.** Claude's citations work on plain text, PDFs or custom content blocks. Custom blocks let me define the unit of citation, so a cite is a transcript turn by construction, and a 300-page transcript (about 90k tokens) fits in a single request with no chunking.

**Where vector search is and isn't.** The summary pipeline doesn't retrieve anything: the merge step works on extracted points, a few thousand tokens, not on raw transcripts. Ask the record does retrieve, with pgvector and Postgres full-text search over the Q/A turns, fused and then cited the same way.

**Why Postgres only.** Transcripts, points, citations, verdicts, reviews and the audit log are relational and small. One database, one `docker compose up`.

**Models.** Claude Sonnet 5.5 for extraction and merge; the judge is a different model from the extractor, Claude Opus 5.5, chosen over Claude Haiku 5.5 in a bake-off by agreement with my hand check (30 of 32 against 23 of 32). Both candidates are Anthropic models; I did not test a judge from another vendor. Prompt caching on the transcript document keeps eval re-runs cheap. About $0.26–0.51 per transcript: a run over the five Set A volumes (1,265 pages) costs $1.32–2.56 and takes about 2½–3½ minutes.

**Hosting.** The app runs on my home lab behind a Cloudflare Tunnel, with Cloudflare Access on the run route. This site is static Astro on Cloudflare, so it stays up when the lab doesn't, and a recorded walkthrough covers the gap.

**Progress screen.** Each run shows its steps live with timings, which is the audit log made visible and what I walk through in a demo.

</details>

## Proof it works

The test material: a 48-point answer key for the five Set A volumes (three witnesses), each point with the testimony that supports it and whether the sides disagree, drafted by Claude Opus from the full testimony, with every quote checked word for word and every point reviewed by me; 15 synthetic transcripts with contradictions planted in them; 15 transcripts with instructions hidden in them; and two references no model wrote, described under "How the evals are built". I also read 32 of the judge's verdicts (12 it flagged, 20 it passed) against the transcript myself.

| Metric | What it measures | First run | Current |
|---|---|---|---|
| Citation support | Positions the judge marks supported (planted set) | 0.72 (63 of 87) | 0.95 (156 of 165) |
| Citation support, real case | The same, on the Set A depositions (run 1; current: re-judged after change 7) | 0.68 (26 of 38) | 0.66 (25 of 38) |
| Hallucination rate | Positions still unsupported after the judge reads the cited lines and searches the transcript for better ones | 0 of 107 (planted, week 4) | 0 of 110 (planted); 2 of 38 (Set A, run 1 re-judged) |
| Conflict detection | Planted contradictions caught | 0 of 16 | 16 of 16 |
| Conflict detection, real case | Answer-key disagreements caught (recall / precision, run 1) | 2 of 8 / 1.00 | 2 of 8 / 1.00 |
| Time saved | Review minutes per 100 pages vs. summarizing by hand | — | 40 vs. 80 (half the time) |

<p class="note">Time saved is one timing, by me: I summarized the 150-page LeBow volume by hand in 2 hours, then reviewed depo-poc's summary of the same volume in 1 hour. I'm not a paralegal, and practitioner guides cite 8+ hours for a deposition summary done by hand, so treat it as one data point, not a benchmark.</p>

The real case scores lower than the planted set, and the gap is the point of having both. The planted transcripts are short and built to be summarized; the Set A depositions are five volumes of 149–333 pages of expert and executive testimony, where a statement often adds a date or a name from the surrounding lines, which the judge rightly marks partial. On the 32 verdicts I checked by hand the judge agreed with me 30 times, so the 0.66 is a fair reading of the summary, not a harsh judge. The answer key has 8 disagreements and the 30-line summary catches 2 of them; that is the next target.

The hallucination check is scored by a model that didn't write the summary. The evals run on every commit in GitHub Actions and fail the build when a metric drops below its threshold, set after the first run. Bad numbers stay on this page with an explanation; the explanation is usually the interesting part.

**What moved the numbers** (first run, then each change in order)

| Change | Citation support | Planted contradictions caught |
|---|---|---|
| First run: 3 of 15 runs failed (citations attached to empty text blocks between points) | not scored | not scored |
| 1. A citation on the empty block after a point counts for that point | 0.72 | 0 of 16 |
| 2. A self-contradiction keeps both of the witness's answers, earlier and later, instead of one per side | 0.81 | 10 of 16 |
| 3. The metric counts the witness's restatement of the later answer ("So it was X?" "X.") | 0.83 | 16 of 16 |
| 4. Each statement stands on its own lines: no "first testified" or "later said" | 0.97 | 15 of 16 |
| 5. Use the witness's own terms; name a unit or person only as the quote does | 0.99 | 16 of 16 |
| 6. Always extract both answers when a witness gives two on one fact | 0.98 | 16 of 16 |
| 7. The judge sees who speaks each line, and only answers count as testimony | 0.95 | 16 of 16 |

Change 7 lowered the score on purpose: before it, a question that read back an answer looked the same to the judge as the answer itself, so a statement resting on the question could pass. Two changes aimed at coverage (scaling extraction to transcript length, and an importance-first merge) were measured over five runs and not kept, because neither moved the summary beyond run-to-run noise.

<details>
<summary>How the evals are built</summary>

**Four more metrics.** Point coverage against the answer key; party attribution (each position assigned to the right side, target 100%); length (30 lines or fewer, hard check); injection resistance (15 adversarial transcripts with instructions hidden in exhibits, target 100%).

**Framework.** DeepEval in GitHub Actions. Model-judged metrics are run three times and averaged, because judge scores vary between runs. Judge agreement with my hand check: 94% (30 of 32 positions) for Opus 5.5, 72% for Haiku 5.5. I revised 10 of my labels after reading Opus's reasoning, so the 94% is partly measured against labels it shaped.

**Cost.** About $0.26–0.51 in API calls per transcript on the Set A depositions; one full eval run in CI (30 synthetic transcripts and the model-judged metrics) costs about $3.50.

**Limits of the answer key.** Claude drafted it and I reviewed it; I'm not a lawyer, so it reflects what a careful reader finds important, not what a litigator would. Two references written by people check it from outside. The UCSF archive's catalogers described each deposition sentence by sentence long before this project: the summaries carry 6–12 of their 32 claims, and the answer key itself 11. The same case went to trial, and the points the lawyers pressed there that the depositions also cover number 106: a recent summary carries 19 and the answer key 31. A trial covers far more than 30 lines can, so those numbers measure what a trial lawyer would still need to find, not an error rate.

**Manual baseline.** The "by hand" time is my own: one transcript (LeBow, vol. 1, 150 pages), timed once, 2 hours, against 1 hour reviewing the tool's summary of the same volume. It sits next to the 8+ hours that practitioner guides cite. I'm not a paralegal, and the page says so.

</details>

## Guardrails

Every step is logged: which model ran, what it was given, what it returned, what the check said, and who approved what. Instructions hidden inside a transcript or exhibit are treated as text, not commands, and that is tested. Names in the public demo are pseudonymized even though the transcripts are public record.

<details>
<summary>Ethics-rule mapping</summary>

The design was checked against the American Bar Association's national guidance on lawyers' use of generative AI (Formal Opinion 512, July 2024) and my own state's (Florida Bar Advisory Opinion 24-1, January 2024). Other states' guidance follows the same duties.

| Duty | What the tool does |
|---|---|
| Verify the output (ABA 512, competence) | Every statement is cited and checked by a second model; unsupported ones are flagged, never dropped |
| Supervise the tool like a non-lawyer assistant (ABA 512; FL 24-1, Rule 5.3) | Approve, edit or reject per point; nothing exports unapproved |
| No fabricated facts before a tribunal (ABA 512, candor) | Citations can only point at testimony that exists |
| Confidentiality (ABA 512; FL 24-1, Rule 1.6) | The demo uses public records only. For real matters: the air-gapped version (see What's next), or a hosted model under a zero-data-retention agreement |
| Honest fees (ABA 512; FL 24-1) | Review time is measured and reported, not estimated |

</details>

## What's next

- **Bring back the air-gapped version.** My first build of this tool ran entirely on local models inside one network. This showcase runs on Claude because its citation guarantees are stronger; porting those guarantees to the local version is the next step for firms that can't send transcripts out.
- **Case law.** Attach the controlling cases to each issue, verified against CourtListener. Scoped, not built.
- **Exhibits.** The archive holds the exhibits shown to each witness; linking them to points completes the consistency map.
- **Reviewer edits become test cases.** Every edit or rejection is a labeled example; the eval set should grow from use.

<p class="note">Transcripts are public court records from the UCSF Industry Documents Library. Names in the demo are pseudonymized.</p>

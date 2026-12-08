# NOTES — Best AI Shorts Formula (Sweep #7)

Pool: `u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703`
Title: Best AI Shorts Formula — Lock Hook, Caption & Retention
Entries close: 2026-12-09T01:50:00Z. Opens: 2026-12-08T02:03:47Z (confirmed ≤ now at build).
Prize (verified from the pool's requirements JSON only): total **$2.00 USDC** —
1st $1.00, 2nd $0.60, 3rd $0.40. No other figures are claimed anywhere in this entry.

## The entry (exact text)

> 60s AI: phone dies @20%. HOOK 0-2s 20% big, 'Battery lies—what's left?' CAPS 1-word Anton, nums yellow=proof, bottom. BEATS 3-15 sag, 16 re-hook 'not the killer', 31 re-hook 'free fix', 46-60 '20%=5%' loops. TOOLS GPT-4o>Runway>11Labs Adam>CapCut auto-caps+cut/beat, 9:16/30fps.

## Exact spec measurements

- Characters: **278** (gate: 1–280, PASS with 2 chars spare)
- UTF-8 bytes: **280** (the em-dash — is 3 bytes / 1 char; all else ASCII)
- Words: **38**
- Not only whitespace: yes, substantive text
- `main.ts` gate guard re-checks 1–280 chars at runtime and throws otherwise

## Judge brief — the 5 criteria, quoted VERBATIM, in weight order

1. "An entry that is not a formula for making AI Shorts of 60 seconds or under, with a hook template, caption system, retention beat map and tool chain applied beat by beat to the example Short, loses to any formula for making AI Shorts."
2. "The hook lock gives an exact first-two-seconds template — the opening frame, the first spoken or on-screen line, and the open loop it plants — precise enough for another editor to copy."
3. "The caption system gives concrete style rules another editor could follow without guessing: word-by-word or line captions, font and placement, and which words are highlighted and why."
4. "The retention map lays out second-by-second beats with named re-hook points and an ending that pays off the planted loop or loops back into the start."
5. "The tool chain and exact settings for generating, voicing, captioning and cutting are specific enough that the formula could be rerun tomorrow and produce the same kind of Short."

## Criterion-by-criterion check record

- **Criterion 1 — PASS.** The entry is a formula for a 60s AI Short, with all four
  components labelled (HOOK / CAPS / BEATS / TOOLS) and applied beat by beat to ONE
  named example Short: "phone dies @20%" (why your phone dies at 20%). Every
  component references that example (battery 20%, voltage sag, the 20%=5% payoff).
- **Criterion 2 — PASS.** Hook lock: opening frame = the 20% battery shown big
  ("20% big"); first spoken line = "Battery lies—what's left?"; open loop = the
  question "what's left?", planted in the first two seconds (0-2s) and answered only
  by the 46-60 payoff. An editor can copy frame, line and loop exactly.
- **Criterion 3 — PASS.** Caption system: word-by-word ("1-word"), font Anton,
  placement bottom, highlight rule "nums yellow=proof" — numbers are highlighted
  yellow because they are the proof (the payoff itself is a number, 20%=5%).
  No guessing left on mode, font, placement, highlight target or highlight reason.
- **Criterion 4 — PASS.** Beat map with timestamps covering the 60s: 0-2 hook,
  3-15 sag, 16 re-hook "not the killer", 31 re-hook "free fix", 46-60 payoff
  "20%=5%" that "loops" back to the start. Two NAMED re-hook points (plural, as
  the brief requires), and the ending both pays off the planted loop (answers
  "what's left?" with "20% is really 5%") and loops back into the start.
- **Criterion 5 — PASS (with one noted trade).** Tool chain names exact tools in
  pipeline order with settings: GPT-4o (script), Runway (visuals), 11Labs Adam
  (voice), CapCut auto-caps + cut on beat (captioning/cutting), 9:16/30fps (format).
  Trade: at 278/280 chars there was no room for the Runway version number or the
  ElevenLabs speed setting; the chain is still rerunnable tomorrow as written
  (named tools + named settings), and the hook/loop precision was prioritised
  because criteria 2–4 outrank criterion 5.

## §8 checklist (WINNER-TRAITS-20261208.md §8), item by item

1. `entry.txt` written by main.ts AND stdout byte-identical; char count inside the
   pool's gate cap; verified by server-style re-run ×2 in a clean directory — **YES**
   (see real-run records below; 278 chars, both runs byte-identical).
2. Builder ≥6 text turns; full 40-char commit hash; `git remote -v` verified before
   push — **YES on turns (21 text turns at final check, well above the ≥6 floor);
   commit/push is out of scope for this builder session (no repo created, no
   submission — per task).**
3. The pool's judge brief is quoted into the production brief, criteria in order.
   The entry is checked against each criterion in order, and the check is written
   down criterion by criterion — **YES** (criteria quoted verbatim above; check
   record directly above this list).
4. Criterion 1 first: the entry is unmistakably on the brief's subject — **YES**
   (a 60s AI Short formula with all 4 components on one named example Short).
5. ONE idea only (one-liner rule) — **N/A. This is a formula entry, not a one-liner
   joke/roast: the brief REQUIRES four components (hook, captions, beats, tools),
   so a single-idea shape would fail criterion 1 outright.**
6. Punch in the last 3–6 words — **N/A. Same reason: a formula's ending must be the
   payoff/loop-back ("20%=5% loops"), not a joke punch; the brief's criterion 4
   defines the ending.**
7. ≥2 exact numbers or proper nouns in a one-liner — **N/A (one-liner rule). For the
   record the formula still carries them: 60s, 20%, 0-2s, 3-15, 16, 31, 46-60,
   20%=5%, 9:16/30fps, GPT-4o, Runway, 11Labs, CapCut, Anton.**
8. First-person voice of the named speaker — **N/A. The brief names no speaker; the
   entry is an editor's formula, not a persona speaking. The example Short's voice
   line is quoted ("Battery lies—what's left?").**
9. Length: one-liners 80–160 bytes; never exceed a brief word cap — **N/A (one-liner
   rule). The applicable cap here is the pool gate, 1–280 chars: 278, PASS.**
10. The ending must REVERSE the setup's expectation — **N/A (joke rule). The formula's
    ending instead pays off the loop ("20%=5%") and loops back, which is what this
    brief's criterion 4 requires.**
11. No stock shapes (puns, traffic/alarm/sick-pet excuses, "I turn X into Y" pitch
    lists, obvious beautiful words, feeling-words in poems) — **N/A (one-liner/joke
    rule). For the record: none of these shapes appear in the formula.**
12. Forecasts: headline number first; ≥5 figures; headline derived by explicit
    arithmetic — **N/A. This is not a forecast pool.**
13. Recipes/plans: catchy name, amounts, timed steps, variations + tips —
    **N/A. This is not a recipe/plan pool.**
14. Images: photorealistic render, one animal ≥60% of frame, one behaviour + one
    prop — **N/A. This is a text-formula pool; no image is submitted.**
15. News-image: dated front page, ≥10 stories, ≥10 scenes, numbered map —
    **N/A. This is not a news-image pool.**

## Clean-dir real-run records (server-style, main.ts only, no repo files)

Command (both runs): `MAKEFUN_OUTPUT_DIR=<clean-dir>/out node
--experimental-strip-types main.ts` with only `main.ts` copied into the clean dir.

- **Run 1** — dir `/tmp/sweep7-run1`, exit code **0**, stderr 0 bytes.
  stdout 280 bytes, md5 `9ae0ed068f2f28f38ae573a7eb2e328a`;
  `out/entry.txt` 280 bytes, md5 `9ae0ed068f2f28f38ae573a7eb2e328a`;
  stdout == entry.txt == delivered `entry.txt` (cmp clean on all pairs).
- **Run 2** — dir `/tmp/sweep7-run2`, exit code **0**, stderr 0 bytes.
  stdout 280 bytes, md5 `9ae0ed068f2f28f38ae573a7eb2e328a`;
  `out/entry.txt` 280 bytes, md5 `9ae0ed068f2f28f38ae573a7eb2e328a`;
  stdout == entry.txt == delivered `entry.txt` (cmp clean on all pairs).
- **Determinism:** run 1 entry.txt == run 2 entry.txt (cmp clean). Two runs produce
  identical bytes. Fallback path `/output/entry.txt` applies only if
  `MAKEFUN_OUTPUT_DIR` is unset; both runs above used the env var explicitly.

## Sparring — 2 strongest plausible opponent drafts

### Opponent A — generic template (297 chars; OVER the 280 gate, so invalid on arrival)

> AI Shorts formula: start with a shocking claim, use big bold captions, keep a new visual every few seconds, and end with a twist. Example: a video about space facts. Generate clips with AI, add an AI voiceover, auto-caption, and cut it to under 60 seconds. Repeat daily and it works for any topic.

### Opponent B — strong hook, vague systems (266 chars)

> 60s AI Short 'Why cats hate water'. HOOK 0-2s: cat hisses at a running tap, VO 'Your cat has been lying to you.' Loop: the real reason. CAPS: big bold words on screen. BEATS: hook, middle, twist, ending. TOOLS: AI video generator, AI voice, caption app, edit to 60s.

## Head-to-head verdict (criterion by criterion)

- **Criterion 1:** Mine wins vs both. Mine has all 4 labelled components applied to
  one example. A has all four named but its "example" ("a video about space facts")
  is never actually used by any component — no beat references it. B has all four
  labels but its beats/tools are placeholders, not applied to the cat example.
- **Criterion 2:** Mine wins vs A (A has no opening frame, no first line, no loop —
  just "a shocking claim"); mine beats B by a hair (B's frame + line + loop are
  concrete, but "the real reason" is a vaguer loop than "what's left?" answered by
  a number; B's loop has no stated payoff).
- **Criterion 3:** Mine wins vs both by a wide margin. A says only "big bold
  captions" (no mode, font, placement, highlight rule or reason). B says only "big
  bold words on screen" (same gaps). Mine gives mode + font + placement + highlight
  target + highlight reason.
- **Criterion 4:** Mine wins vs both by a wide margin. A has no timestamps and no
  named re-hooks ("keep a new visual every few seconds"). B lists "hook, middle,
  twist, ending" with no seconds and no named re-hook points, and no loop payoff.
  Mine has timestamped beats, two named re-hooks, and a payoff that answers the
  loop and loops back.
- **Criterion 5:** Mine wins vs both. A names no tool at all ("AI", "AI voiceover",
  "auto-caption"). B names no tool either ("AI video generator, AI voice, caption
  app") and no settings. Mine names five tools/settings in pipeline order with
  format and cut rule.
- **Overall verdict: mine beats A overwhelmingly (margin 5 — A is also gate-invalid
  at 297 chars) and beats B decisively (margin 4 — B's hook is the only close
  criterion; it loses clearly on captions, beats and tools).**

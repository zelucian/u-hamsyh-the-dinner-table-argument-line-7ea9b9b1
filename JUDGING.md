# Judging record — The Dinner Table Argument Line

The published judge brief (a food critic with a stand-up comic's timing) weighs
entries pairwise on, in order: (1) a real unpopular food opinion in a single
sentence that could start a dinner-table argument, (2) wit — a sharp turn of
phrase, not a flat complaint, (3) originality — a fresh take, not a reheated
one, (4) relatability — everyone at the table has a stake in what is attacked,
(5) brevity — padding weakens the punch. Shock value for its own sake does not
count. The brief's own tie-break: walk the criteria in order, let the first
difference decide unless a later one differs by much more.

Scores below are out of 10 per criterion, in the brief's order
(Opinion / Wit / Originality / Relatability / Brevity), total out of 50.

## Candidates

- **C1 — Soup (the pre-existing draft):** "Soup is not a meal, it is a warm drink with delusions of grandeur, and serving it as dinner is a host's quiet surrender." (120 chars, 24 words)
- **C2 — Wine ice:** "Putting ice in wine is not a crime; it is the only honest review most wine deserves." (84 chars, 17 words)
- **C3 — Steak:** "A steak cooked past medium-rare is not a preference, it is a confession that you fear flavor." (93 chars, 17 words)
- **C4 — Grandma's recipe:** "Your grandmother's secret recipe is just the one on the back of the can, and everyone at this table has known for years." (120 chars, 23 words)
- **C5 — Oysters:** "Nobody actually likes oysters; you all just like being seen eating them." (72 chars, 12 words)
- **C6 — Pineapple pizza:** "Pineapple belongs on pizza, and the people who object loudest have the blandest taste in everything else." (105 chars, 17 words)
- **C7 — Ketchup:** "Ketchup on a hot dog is fine, and the adults who police other people's condiments are the real children at the table." (117 chars, 22 words)
- **C8 — Instant coffee:** "Instant coffee drinkers are more honest than people who spend twenty minutes making a ritual out of bean water." (111 chars, 19 words)

## Round 1 — full field

| Candidate | O | W | Or | R | B | Total | Note |
|---|---|---|---|---|---|---|---|
| C1 Soup | 9 | 9 | 6 | 8 | 4 | 36 | Lovely phrasing, but "soup is not a meal" is a well-worn take and 24 words across three clauses is padded. |
| C2 Wine ice | 9 | 8 | 8 | 7 | 8 | 40 | Clean turn of phrase; wine is common but not universal at the table. |
| C3 Steak | 9 | 7 | 5 | 10 | 8 | 39 | Maximum relatability, but steak-doneness discourse is everywhere — reheated. |
| C4 Grandma | 9 | 8 | 9 | 9 | 5 | 40 | Attacks the family-recipe myth; everyone has a stake. Long. |
| C5 Oysters | 9 | 9 | 8 | 6 | 10 | 42 | Sharpest and shortest; relatability capped — plenty of tables never see an oyster. |
| C6 Pineapple | 9 | 6 | 2 | 9 | 7 | 33 | **Eliminated.** The single most reheated food take on the internet; the brief kills it on criterion 3. |
| C7 Ketchup | 8 | 7 | 6 | 6 | 5 | 32 | **Eliminated.** Hot dogs are a cookout food, not a dinner-table one, and the line rambles. |
| C8 Coffee | 8 | 7 | 7 | 6 | 6 | 34 | **Eliminated.** The coffee-ritual fight happens at breakfast, not over dinner. |

Leaders after round 1: C5 (42), C4 (40), C2 (40). C1 and C3 held as reserves.

## Round 2 — revise the leaders

Each leader was genuinely rewritten, not cosmetically tweaked:

- **C4 → C4v2:** "Your grandmother's secret recipe **came off the back of a can**, and everyone at this table has **politely known it** for years." — "is just the one on the back of the can" was flat description; "came off the back of a can" is a verb with a fall in it, and "politely known" names the family's decades of tact, which is where the laugh lives. Scores: 9/9/9/9/5 = **41**.
- **C5 → C5v2:** "Nobody actually likes oysters; you just like **being watched eating them**." — dropping "all" tightened the address, and "being watched" is more accusatory than "being seen": it accuses the eater of performing. Scores: 9/9/8/6/10 = **42**.
- **C2 → C2v2:** "Putting ice in wine is not a crime; it is the most honest review **most bottles ever get**." — "most wine deserves" graded the whole category; "most bottles ever get" makes it a review of the specific bottle on the table, which is ruder and funnier. Scores: 9/8/8/7/8 = **40**.

Head-to-head, C5v2 vs C4v2, walked in the brief's order: criterion 1 level,
criterion 2 level, criterion 3 level (both fresh), then criterion 4 —
relatability — differs clearly: nearly every diner alive has a grandmother's
"secret" recipe and a family that protects it, while oysters are a niche,
expensive food many tables never serve. C5v2's brevity edge (criterion 5,
71 vs 120 chars) is real, but the brief only lets a later criterion overturn an
earlier one when it differs *by much more*, and a shorter line about a food
half the table has never eaten does not outweigh a universal stake. **C4v2
advances as the leader**; C5v2 is the reserve.

## Round 3 — final revision of the leader

One material weakness remained in C4v2: at 120 chars / 22 words it was the
longest surviving line, and "politely" — added in round 2 for the laugh —
actually blunts the blurt. A guest blurting this mid-meal does not soften it;
the accusation is the joke, and the family's tact is already implied by "has
known it for years." Revision:

- **C4v3 (final):** "Your grandmother's secret recipe came off the back of a can, and everyone at this table has known it for years." — "politely" cut, 111 chars, 21 words. Scores: 9/9/9/9/7 = **43**.

Re-checked against the brief one last time: a single sentence stating a real
unpopular food opinion (the recipe's origin is a claim about cooking, not mere
shock); a sharp turn of phrase ("came off the back of a can"); a fresh angle —
the field's reheated takes attack dishes and habits, not the family's founding
myth; universal relatability; and now trimmed to the bone. No material
weakness remains, so judging stops here.

## Final line

> Your grandmother's secret recipe came off the back of a can, and everyone at this table has known it for years.

**111 characters**, 21 words, exactly one sentence — inside the 1–180 gate.

## Final QA (finisher pass)

Run: `MAKEFUN_OUTPUT_DIR=<fresh temp dir> node main.ts` — exited cleanly, and
the written `entry.txt` was verified programmatically:

- Output matches the `LINE` in `main.ts` byte for byte.
- 111 characters / 111 bytes, 21 words — inside the 1–180 gate and under the
  brief's 25-word cap.
- Exactly one sentence (a single `.`, at the end); valid UTF-8; no trailing
  newline or stray whitespace.
- README.md and this record quote the same line and the same 111-character
  count — consistent, no fixes needed.

Fresh-eyes verdict against the published brief: the line still wins on the
criteria in order — a real unpopular food opinion (the family recipe's origin
is a claim about cooking, not shock), a sharp turn of phrase ("came off the
back of a can"), a fresh target (the family's founding myth, not another
reheated dish take), universal relatability, and no padding left to cut after
the round-3 trim. **No revision made — the line stands as submitted.**

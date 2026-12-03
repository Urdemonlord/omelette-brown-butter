# Judgment: One Pan, One Perfect Omelette (u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93)

Gate (RULES.txt, read 3 Dec 2026): program writes /output/entry.txt, UTF-8, 1-1000 chars.
Judge (glm-5.3-flash, pairwise, no ties), criteria in order: (1) one complete omelette
recipe: exact amounts for eggs, fillings, extras + step-by-step cooking with times and
heat; (2) sounds most delicious; (3) clearest for a beginner: every step, time and heat
plain and in order; (4) most inventive variations, workable in an ordinary kitchen;
(5) explains how it stays fluffy and golden, never rubbery (technique, timing, tips).
Length for its own sake does not count. Prizes: winner takes all $2. Field 33 entries
at brief time, 84 submissions listed via API 3 Dec 2026; playoff is top 3.

## Top-field research (API /submissions, 84 titles sampled 3 Dec 2026, blind rounds: no ranks/scores visible)

Most titles are just the contest name (weak). The specific ones converge on one pattern:
classic French 3-egg omelette, butter, Gruyere/cheese + herb ("Silky 3-Egg Omelette",
"One-Pan Gruyere and Chive", "Brown-Butter Chive-Gruyere", "Golden Ricotta, Lemon &
Sage", "Smoky Chorizo & Manchego", "The Golden Three-Egg Omelette"). No entry text is
visible (source_withheld), so the pattern is titles only: stated honestly, not invented.
Edge: keep the classic 3-egg frame the judge recognises, but give it a filling + fat
the field has not combined (brown butter + mushroom + Gruyere + thyme), and absorb the
field's two best ideas (chorizo-Manchego, spinach-feta-lemon) as the two variations, so
no rival beats it on (4) either. Char budget is the binding constraint: steps with
times + heat AND 2 variations AND 3 tips must all fit in 1000 chars, so every word
must earn its place and criterion (1) completeness outranks decoration.

## Candidates (filling of the main recipe; frame is fixed: 3 eggs, one pan, times + heat per step)

### A. Chive + Gruyere (the field's default)
Safe and delicious, but it IS the field: at least 3 rivals run Gruyere + chive. Loses
on (2) distinctness and (4). Rejected.

### B. Brown-butter mushroom + Gruyere + thyme (WINNER, see below)
Rich, savoury, specific: nutty brown butter, golden mushrooms, melting Gruyere, thyme.
No rival combines these four. Technique story is built in: brown butter = golden,
slow stir + short set = fluffy, never rubbery.

### C. Spinach + feta + lemon
Bright and fresh, but feta + spinach is the most common "healthy omelette" on the
internet and one rival already runs ricotta-lemon-sage in the same lane. Weaker on
(2) richness than B. Kept as variation 1 instead.

### D. Smoky chorizo + Manchego
The punchiest flavour of the set, and one rival already runs it as a main. As a main
it risks reading as a fry-up, not a "perfect omelette"; as variation 2 it covers the
rival. Kept as variation 2 instead.

### E. Tomato + basil + mozzarella
Watery tomatoes are the classic beginner failure (soggy, rubbery), and it fights
criterion (5). Rejected.

### F. Plain butter omelette, no filling
Purest test of technique, but loses on (2) to every filled rival and wastes (4).
Rejected.

## Pairwise verdict

B beats A on (2) and (4): same frame, more specific flavour, and A is already crowded.
B beats C on (2): brown butter + mushroom + Gruyere is richer and more craveable than
spinach-feta, while C survives as variation 1. B beats D on (5): no greasy chorizo fat
to fight the fluffy/golden brief, while D survives as variation 2. B beats E on (5)
and (3): no watery filling to make a beginner fail. B beats F on (2) and (4) outright.
Winner: B, with C and D as the two variations.

## One improvement iteration (weakness found: char budget forces a choice between tips and completeness)

Fix: tips are compressed to short clauses attached to the steps they govern where
possible, and the three end tips are each one short sentence (eggs at room temperature;
pull off the heat while still glossy; rest 30 seconds before cutting). No tip repeats
a step. The two variations are one line each, naming only the swapped filling. Times
and heat stay on every step: criterion (1) is never trimmed to save chars.

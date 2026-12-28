// ALS presenter cues: one entry per slide, shown in the presenter view (press P in the deck).
// Edit the text between the backticks. Lines starting with "- " are bullets; indent with two spaces for sub-bullets.
// Keep this file in the same folder as ALS_Deck.html. You can also edit cues in the presenter view and press "Save cues file".
window.CUES = {
  1: `- Thanks for coming
- Quick on basics, more time on how the model works`,
  2: `- Four parts: why · inputs · scenarios · engine
- Watch for the blue "Where it gets complex" boxes`,
  3: `- (pause) So, quickly, the why.`,
  4: `- "You've all seen this picture"
- Assets: markets, credit, reinvestment
- Liabilities: behaviour, guarantees
- Different drivers → can't look at one side alone`,
  5: `- Left panel = the usual list → skip
- The three on the right = what actually hurts:
  - Duration mismatch → Japan, 1990s
  - Guarantee = an option we sold
  - Liquidity spiral`,
  6: `- Simpler than it looks
- In → scenarios → actions → out
- The loop-back arrow is the bit people forget`,
  7: `- We don't do this alone
- In: Experience Study, Pricing, Reinsurance
- Out: Reporting, Investment, Risk
- Upstream change → we feel it`,
  8: `- (pause) Now the inputs. Let's start with assets.`,
  9: `- An asset = cash flows + sensitivities + what happens at maturity
- Reinvestment: easy to overlook, drives a lot
- Complexity: several sources · look-through · ratings · asset mapping`,
  10: `- Options are what make it hard: walk away · floor · discretion
- Behaviour: lapses react to rates · mortality both ways · expenses creep
- Complexity: long projections · model points · assumption shocks`,
  11: `- Summary of the four assumption groups
- (Long) Which ones react to the scenario?`,
  12: `- (pause) Next, scenarios: where the numbers actually come from.`,
  13: `- Why stochastic? One path vs the spread
- Guarantees non-linear → one path understates the cost
- Antithetic variates: each path + its mirror → less noise
- Point at the two numbers: 0 bp on one path vs ~10 bp across the distribution`,
  14: `- Two questions:
  - RW = "what do we think could happen?" → planning
  - RN = "what would the market charge?" → guarantees
- Complexity: different models · two calibrations · hard to trace results back to scenarios`,
  15: `- ESG gives: rates, equity, spreads, inflation
- The trade-off: negative rates vs fitting vols
- Displaced LMM + stochastic vol:
  - displacement → rates can go negative
  - stochastic vol → fits the smile`,
  16: `- Check before we use RN scenarios
- Discounted asset ≈ today's value → average hovers around 1
- Some wobble is fine; look for a pattern
- If it drifts → calibration, drift, discounting`,
  17: `- Once we trust the scenarios → push to the extreme
- 1-in-200 = 99.5th percentile, bad but plausible
- Shock rates, equity, spreads → rerun everything
- Chart: base → 99.5% point = the loss that drives capital`,
  18: `- (pause) OK, last section: what happens inside the engine.`,
  19: `- Same seven steps, every period, every path
- (Run your eye down the list; don't read it)
- Step 5 resets apply from next period`,
  20: `- Long-term target mix, tested across scenarios
- Constraints: liquidity, credit, regulation
- Example: assets 8.6y vs liabilities 9.4y → 0.8y short
- "Is closing the gap worth it?"`,
  21: `- Bonus = how we share surplus
- Drivers → how we set it → what it changes
- Decided scenario by scenario → feeds back into CF and capital`,
  22: `- Credited ≈ earned − spread, floored by guarantee
- Portfolio vs new money → ties to reinvestment
- Guarantee = a put we've written
- Too slow when rates rise → people leave
- Crediting strategy = an ALM lever
- Optional: click "New-money yield" → B (lapse pressure) disappears, A (spread squeeze) grows = the trade-off`,
  23: `- Rules interact → small changes are hard to trace
- Every period, every path → heavy to compute
- Parallel changes collide → test across the full model
- → Clear governance: collect, prioritise, test`,
  24: `- (pause) So, to wrap up.`,
  25: `- 01 Results are made in the inputs
- 02 RW and RN answer different questions; the handover is the hard part
- 03 Governance keeps it manageable
- → Thanks, questions`,
};

// Finish-by times from the 15-minute timing plan (m:ss, cumulative). The presenter view compares these to the timer.
window.CUE_TARGETS = {"1": "0:15", "2": "0:35", "3": "0:40", "4": "1:15", "5": "2:10", "6": "2:40", "7": "3:15", "8": "3:20", "9": "4:10", "10": "5:00", "11": "5:10", "12": "5:15", "13": "6:05", "14": "6:55", "15": "7:45", "16": "8:30", "17": "9:15", "18": "9:20", "19": "10:05", "20": "10:45", "21": "11:20", "22": "12:15", "23": "13:00", "24": "13:05", "25": "13:40"};

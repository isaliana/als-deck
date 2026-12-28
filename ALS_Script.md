# Asset Liability Strategy Modelling Overview: Presenter Script

**Audience:** Anyone who works with asset-liability models or wants to understand them
**Length:** 15 minutes, 25 slides, 4 sections (plus a Key Takeaways divider)

Each slide has **Cues** (glance at these on the day) and **Word-for-word** (for rehearsal). Rehearse with the full text a couple of times, then present from the cues. It will sound more natural if you don't try to recite it exactly.

---

## Delivery notes

- **Point, don't read.** The audience can read the slide faster than you can say it. Say "you can see the four here" and pick one or two things, rather than going through every bullet.
- **Pause at each divider.** Two seconds of silence tells people a new part is starting better than any sentence does.
- **Slow down on the key ideas:** guarantees are options, one path understates their cost, and real-world and risk-neutral answer different questions.
- **Keep it conversational.** Talk about what the model does, not what "one should" do.
- **Let the Complexity boxes land.** They show where theory meets practice, so give them a beat.

---

## Timing plan

| # | Slide | Target | Running |
|---|---|---|---|
| 1 | Title | 0:15 | 0:15 |
| 2 | Agenda | 0:20 | 0:35 |
| 3 | Section 01 divider | 0:05 | 0:40 |
| 4 | ALM purpose overview | 0:35 | 1:15 |
| 5 | Why ALM matters | 0:55 | 2:10 |
| 6 | High-level modelling workflow | 0:30 | 2:40 |
| 7 | Stakeholders | 0:35 | 3:15 |
| 8 | Section 02 divider | 0:05 | 3:20 |
| 9 | Asset data essentials | 0:50 | 4:10 |
| 10 | Liability profile summary | 0:50 | 5:00 |
| 11 | Model assumptions snapshot (**flex**) | 0:10 / 0:40 | 5:10 |
| 12 | Section 03 divider | 0:05 | 5:15 |
| 13 | Stochastic scenario overview | 0:50 | 6:05 |
| 14 | Real vs risk-neutral valuation | 0:50 | 6:55 |
| 15 | Scenario generation approach | 0:50 | 7:45 |
| 16 | Martingale test for ESG | 0:45 | 8:30 |
| 17 | 1-in-200 shock application | 0:45 | 9:15 |
| 18 | Section 04 divider | 0:05 | 9:20 |
| 19 | Projection engine overview | 0:45 | 10:05 |
| 20 | SAA modelling structure | 0:40 | 10:45 |
| 21 | Participating bonus mechanics | 0:35 | 11:20 |
| 22 | Universal life crediting logic | 0:55 | 12:15 |
| 23 | Management action complexity | 0:45 | 13:00 |
| 24 | Key Takeaways divider | 0:05 | 13:05 |
| 25 | Key takeaways | 0:35 | **13:40** |

**Buffer:** about 1–1.5 minutes. Real delivery usually runs a bit longer than rehearsal. If you're running short, use the long version of slide 11. If you're running over, use the short version and keep slide 7 brief.

**Checkpoints:** by 5:15 you should be starting Section 03, and by 9:20 you should be starting Section 04.

---

## Slide 1 — Asset Liability Strategy Modelling Overview · 0:15

**Cues**
- Thanks for coming
- Quick on basics, more time on how the model works

**Word-for-word**
> Morning, everyone, and thanks for coming. I'll go quickly through the basics of asset-liability modelling, and spend more time on what actually happens inside the model, and where it gets tricky.

---

## Slide 2 — Agenda · 0:20

**Cues**
- Four parts: why · inputs · scenarios · engine
- Watch for the blue "Where it gets complex" boxes

**Word-for-word**
> There are four parts: a quick recap of why we do this, then the inputs, then the scenarios, and finally the engine itself. One thing to look out for: a few slides have a blue "Where it gets complex" box at the bottom. That's where the theory runs into practice, and it's the part I'd most like you to take away.

---

## Slide 3 — Section 01 divider · 0:05

> *(pause)* So, quickly, the why.

---

## Slide 4 — ALM purpose overview · 0:35

**Cues**
- "You've all seen this picture"
- Assets: markets, credit, reinvestment
- Liabilities: behaviour, guarantees
- Different drivers → can't look at one side alone

**Word-for-word**
> You've all seen some version of this picture. Assets move with markets, credit and where we reinvest. Liabilities move with policyholder behaviour and the guarantees we've written. The point is that they move for different reasons, so you can't look at either side on its own. That's really the whole reason the model exists.

---

## Slide 5 — Why ALM matters · 0:55

**Cues**
- Left panel = the usual list → skip
- The three on the right = what actually hurts:
  - Duration mismatch → Japan, 1990s
  - Guarantee = an option we sold
  - Liquidity spiral

**Word-for-word**
> The list on the left is the usual one: risk-adjusted return, input into crediting and bonus decisions, solvency, growth. I won't dwell on it.
>
> The three on the right are more interesting, because they're what actually hurts insurers. Duration mismatch: rates fall, assets roll off and get reinvested lower, and at the same time the liabilities get more expensive. That's more or less what happened to the Japanese life insurers in the nineties. Then guarantees: a minimum crediting rate is basically an option we've sold, and if we priced it when rates were high, it's deep in the money when they fall. And the liquidity spiral: people surrender, we sell assets at bad prices to pay them, and that makes it worse. The model's job is to show us these before they happen.

---

## Slide 6 — High-level modelling workflow · 0:30

**Cues**
- Simpler than it looks
- In → scenarios → actions → out
- The loop-back arrow is the bit people forget

**Word-for-word**
> The workflow is simpler than it looks. Inputs go in, we run the scenarios, management actions kick in during the projection, and the metrics come out. The arrow looping back underneath is the part people forget: what comes out usually changes what goes in next time.

---

## Slide 7 — Stakeholders · 0:35

**Cues**
- We don't do this alone
- In: Experience Study, Pricing, Reinsurance
- Out: Reporting, Investment, Risk
- Upstream change → we feel it

**Word-for-word**
> And ALM isn't done alone. Assumptions come from experience studies, product features from pricing, and the reinsurance structure from the reinsurance team. The numbers then go out to reporting, investment and risk. So when something changes upstream, it usually shows up in the results, which is why a fair bit of the job is just talking to people.

---

## Slide 8 — Section 02 divider · 0:05

> *(pause)* Now the inputs. Let's start with assets.

---

## Slide 9 — Asset data essentials · 0:50

**Cues**
- An asset = cash flows + sensitivities + what happens at maturity
- Reinvestment: easy to overlook, drives a lot
- Complexity: several sources · look-through · ratings · asset mapping

**Word-for-word**
> For the model, an asset really comes down to three things: its cash flows, how sensitive it is, and what happens when it matures. That last one, reinvestment, is easy to overlook, but a lot of the results come from it: which asset we buy, at what yield, and within what limits.
>
> Where it gets painful is the data itself. It often comes from several sources. Funds need look-through to what they actually hold. Credit ratings can differ depending on the agency and the reporting basis. And mapping every asset to the right model category takes judgement, and that judgement shows up in the results.

---

## Slide 10 — Liability profile summary · 0:50

**Cues**
- Options are what make it hard: walk away · floor · discretion
- Behaviour: lapses react to rates · mortality both ways · expenses creep
- Complexity: long projections · model points · assumption shocks

**Word-for-word**
> On the liability side, it's the options that make life hard. Policyholders can walk away, usually at the worst moment for the insurer. Guarantees put a floor under what gets paid. And on participating business there is discretion, but only within limits.
>
> Then there's behaviour. Lapses react to rates. Mortality and longevity pull in opposite directions depending on the book. And expenses quietly add up over a long horizon.
>
> In practice, long projections are sensitive to small changes in assumptions. Policies are usually grouped into model points so the run finishes in reasonable time, which costs some accuracy. And every assumption shock adds another run.

---

## Slide 11 — Model assumptions snapshot · FLEX

**Cues**
- Summary of the four assumption groups
- (Long) Which ones react to the scenario?

**Word-for-word: short version (0:10)**
> This one is just a summary of the assumption groups, and we've covered most of it already, so I'll keep going.

**Word-for-word: long version (0:40), only if you're ahead of time**
> This is a summary of the four assumption groups. One way I find useful to think about them is to ask which ones react to the scenario. Mortality and expenses mostly don't. Lapses, crediting and bonus do, because they respond to the economic path. So when a result moves and it's not obvious why, the reactive ones are usually the first place I'd look.

---

## Slide 12 — Section 03 divider · 0:05

> *(pause)* Next, scenarios: where the numbers actually come from.

---

## Slide 13 — Stochastic scenario overview · 0:50

**Cues**
- Why stochastic? One path vs the spread
- Guarantees non-linear → one path understates the cost
- Antithetic variates: each path + its mirror → less noise

**Word-for-word**
> So why stochastic at all? A deterministic run tells you what happens if rates do one particular thing. A stochastic run shows you the whole spread of outcomes. For guarantees that spread matters, because they're non-linear: the value on the average path isn't the average value. So a single best-estimate path will generally understate what they cost.
>
> More scenarios means less noise, but longer runs. One common way to help is antithetic variates, where each path is paired with its mirror image. That cancels out a lot of the noise, so you get more stable numbers from the same run.

---

## Slide 14 — Real vs risk-neutral valuation · 0:50

**Cues**
- Two questions:
  - RW = "what do we think could happen?" → planning
  - RN = "what would the market charge?" → guarantees
- Complexity: different models · two calibrations · hard to trace results back to scenarios

**Word-for-word**
> There are two kinds of scenarios because there are two different questions. Real-world asks "what do we actually think could happen?", and that's for planning and strategy. Risk-neutral asks "what would the market charge for this?", and that's how the guarantees are valued.
>
> Running both is where it gets complicated. Different asset classes need different models, each basis needs its own calibration, and tracing a result back to a scenario input takes work across several steps. So when someone asks "why did this move?", the answer isn't always quick.

---

## Slide 15 — Scenario generation approach · 0:50

**Cues**
- ESG gives: rates, equity, spreads, inflation
- The trade-off: negative rates vs fitting vols
- **Displaced LMM + stochastic vol:**
  - displacement → rates can go negative
  - stochastic vol → fits the smile

**Word-for-word**
> The ESG, the economic scenario generator, gives us the paths for rates, equity returns, spreads and inflation. The table shows the usual model choices, and the trade-off is mostly whether rates can go negative and how well the model fits market volatilities.
>
> The displaced LMM with stochastic volatility is a good example. It's an LMM with two tweaks. The first is a displacement: the model works on the rate plus a fixed shift, so rates can go negative, down to minus that shift. A plain LMM can't do that. The second is stochastic volatility, which lets it fit the volatility smile instead of using just one vol per maturity.

---

## Slide 16 — Martingale test for ESG · 0:45

**Cues**
- Check before we use RN scenarios
- Discounted asset ≈ today's value → average hovers around 1
- Some wobble is fine; look for a pattern
- If it drifts → calibration, drift, discounting

**Word-for-word**
> Before we use risk-neutral scenarios, we check them. The idea is simple. If the scenarios are right, a discounted asset should, on average, be worth what it's worth today. So if you normalise to one, the average should hover around one at every point in time.
>
> We're happy if it stays close to one, stays inside the band, and doesn't drift. There's always a bit of wobble, so we look for a pattern rather than one odd point. If it does drift, we go back to the calibration, the drift and the discounting.

---

## Slide 17 — 1-in-200 shock application · 0:45

**Cues**
- Once we trust the scenarios → push to the extreme
- 1-in-200 = 99.5th percentile, bad but plausible
- Shock rates, equity, spreads → rerun everything
- Chart: base → 99.5% point = the loss that drives capital

**Word-for-word**
> Once we trust the scenarios, we can also push them to the extreme. A 1-in-200 is the bad-but-plausible event, the 99.5th percentile. We shock rates, equity, spreads and the other key drivers, sized in line with the capital framework, and rerun the assets, liabilities and capital.
>
> On the chart, the gap between the base outcome and that 99.5 per cent point is essentially the loss that drives the capital requirement. The reason we bother is that some problems simply don't show up until you push this hard.

---

## Slide 18 — Section 04 divider · 0:05

> *(pause)* OK, last section: what happens inside the engine.

---

## Slide 19 — Projection engine overview · 0:45

**Cues**
- Same seven steps, every period, every path
- (Run your eye down the list; don't read it)
- Step 5 resets apply from next period

**Word-for-word**
> Every period, on every path, the engine does the same seven things. It reads the economy from the scenario, earns the returns on the assets, updates the liabilities, pays out claims, surrenders and expenses, takes any management actions, then rolls the balance sheet forward and records the results.
>
> One detail people sometimes ask about: when a management action resets crediting or bonus in step five, it applies from the next period, not the current one.

---

## Slide 20 — SAA modelling structure · 0:40

**Cues**
- Long-term target mix, tested across scenarios
- Constraints: liquidity, credit, regulation
- **Example: assets 8.6y vs liabilities 9.4y → 0.8y short**
- "Is closing the gap worth it?"

**Word-for-word**
> SAA is our long-term target mix. It's set against risk appetite and liability duration, and tested across the scenarios with the real-world constraints: liquidity, credit limits and regulation.
>
> In this example, and it's illustrative, assets are around 8.6 years and liabilities 9.4, so we're about 0.8 years short. The framework is what lets us ask whether closing that gap is worth the cost.

---

## Slide 21 — Participating bonus mechanics · 0:35

**Cues**
- Bonus = how we share surplus
- Drivers → how we set it → what it changes
- Decided scenario by scenario → feeds back into CF and capital

**Word-for-word**
> For par business, bonus is how we share surplus. It's driven by investment returns, experience and reserving. When we set it, we're smoothing, keeping it sustainable, and making sure it's fair. And in the model, bonus is decided scenario by scenario, so it feeds straight back into the liability cash flows and capital.

---

## Slide 22 — Universal life crediting logic · 0:55

**Cues**
- Credited ≈ earned − spread, floored by guarantee
- Portfolio vs new money → ties to reinvestment
- Guarantee = a put we've written
- Too slow when rates rise → people leave
- Crediting strategy = an ALM lever

**Word-for-word**
> UL is similar in spirit. The credited rate is roughly what we earn minus a spread, with the guarantee as a floor. A few things make it interesting.
>
> Do we credit off the whole portfolio yield, which is stable, or off new money, which moves faster? That choice ties straight into reinvestment. The guarantee is effectively a put we've written: when yields drop below it, we're paying out more than we earn. And if we're too slow when rates go up, policyholders leave for better rates and we end up selling assets at a loss. So the crediting strategy is really an ALM lever in its own right.

---

## Slide 23 — Management action complexity · 0:45

**Cues**
- Rules interact → small changes are hard to trace
- Every period, every path → heavy to compute
- Parallel changes collide → test across the full model
- → Clear governance: collect, prioritise, test

**Word-for-word**
> Which brings me to management actions, one of the hardest parts of any ALM model. The rules for rebalancing, crediting and bonus all affect each other, so a small change can move results in ways that are hard to trace. They're evaluated for every period on every path, so the computing adds up quickly. And when several people change the rules at once, those changes can collide. That's why clear governance matters: one place to collect changes, prioritise them, and test them before they go in.

---

## Slide 24 — Key Takeaways divider · 0:05

> *(pause)* So, to wrap up.

---

## Slide 25 — Key takeaways · 0:35

**Cues**
- 01 Results are made in the inputs
- 02 RW and RN answer different questions; the handover is the hard part
- 03 Governance keeps it manageable
- → Thanks, questions

**Word-for-word**
> So, if you take three things away. First, the projection itself is fairly standard; the results are really made in the inputs, the reinvestment and the management actions. Second, real-world and risk-neutral answer different questions, and the handover between them is where interpretation gets hard. And third, as the model keeps growing, central governance is what keeps it manageable.
>
> That's it from me. Thanks, and I'm happy to take questions.

---

## Likely questions

| Question | Suggested answer |
|---|---|
| How many scenarios are enough? | It's a balance between run time and stability. Increase the number until the metric you care about stops moving materially. Antithetic pairing reduces the noise further. |
| How far negative can rates go in a displaced LMM? | Down to minus the displacement parameter. |
| Why stochastic volatility? | One vol per maturity can't match market prices across strikes. Stochastic vol lets the model fit the smile, which matters for valuing guarantees that aren't at the money. |
| What if the martingale test fails? | Check the calibration, drift and discounting before using the scenarios. One noisy point isn't a failure; a persistent bias is. |
| Where do management action rules come from? | They're strategy rules agreed with the business and applied during the projection. |

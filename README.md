# Asset Liability Strategy Modelling Overview

An introduction to how life insurers model their assets and liabilities together, and where that modelling gets difficult.

Insurers make promises that can last for decades, and they invest to meet them. Assets and liabilities respond to different things, so looking at either side alone can hide risk. Asset-liability management (ALM) models project both sides together, across many possible economic futures.

**[Open the deck in your browser](https://isaliana.github.io/als-deck/ALS_Deck.html)**

![Agenda slide showing the four sections of the deck and the topics in each](assets/agenda.png)

The deck covers four areas:

1. **Why ALM matters:** duration mismatch, underpriced guarantees and liquidity spirals, plus the modelling workflow and who is involved.
2. **What goes into the model:** asset data, liability profiles and the main assumptions.
3. **Scenarios and valuation:** stochastic scenarios, real-world and risk-neutral valuation, the martingale test and 1-in-200 shocks.
4. **How the model works:** the projection engine, strategic asset allocation, participating bonuses, universal life crediting and management actions.

It closes with three takeaways:

- Results depend heavily on the inputs, reinvestment rules and management actions.
- Real-world and risk-neutral scenarios answer different questions.
- Clear governance keeps a growing model manageable.

It suits actuarial, risk and investment readers who know basic insurance terms.

**Format:** 25 slides, about 15 minutes, in HTML with a built-in presenter view (current and next slide, timer and speaker cues). A PDF copy is included.

> **Please note:** this deck is for general knowledge sharing only. It is based on general industry practice and may not reflect the approach of any specific insurer. All figures and charts are illustrative.

## Open the deck

**Online:** open [the live deck](https://isaliana.github.io/als-deck/ALS_Deck.html) in Chrome or Edge. The presenter view works there too.

**Offline:** download the whole repository (**Code → Download ZIP**, then unzip) or clone it, then open `ALS_Deck.html`. It needs no installation or internet connection. Use this option if you want to save your own cues.

Keep `ALS_Deck.html` and `ALS_Cues.js` in the same folder. The cues come from that second file.

| Key | Action |
|---|---|
| `→` `↓` `Page Down` `Space` `Enter`, or click | Next slide |
| `←` `↑` `Page Up` `Backspace`, or click the left third | Previous slide |
| `Home` / `End` | First / last slide |
| `F` | Full screen on / off |
| `P` | Open the presenter view |

## Present with the script

1. Connect the projector or second screen and set your display to **extend**, not mirror.
2. Open the deck and press **`P`**. The presenter view opens in a second window. If nothing appears, allow pop-ups for the page and press `P` again.
3. Drag the **deck** window to the projector, click its title or tab bar, and press **`F`** for full screen.
4. Keep the **presenter view** on your laptop. It shows the current slide, the next slide, the cues for this slide, and a "finish this slide by" time.
5. Move through the slides from either window, with the keyboard or a clicker. Both stay in sync. The timer starts at the first slide change, or when you press **Start**.

Open the presenter view with `P` from the deck each time. If you close the deck window, start again from step 2.

### Cues and the full script

- **`ALS_Cues.js`** holds the short cues shown in the presenter view.
- **`ALS_Script.md`** holds the word-for-word script, timing plan and likely questions. Use it to rehearse. It is not loaded into the presenter view.

To show the full wording on screen, paste a slide's text from `ALS_Script.md` into its cue box. **A−** and **A+** change the text size.

### Edit the cues

Type in the cue box in the presenter view. Edits are remembered in that browser only. To keep them, press **Save cues file** and replace `ALS_Cues.js` in this folder. **Revert slide** undoes your edits to the current slide.

You can also edit `ALS_Cues.js` in a text editor, then reload the deck and reopen the presenter view.

While you are typing, the arrow keys move the text cursor. Use `Page Up` / `Page Down` to change slides, or press `Esc` to leave the box.

## Files

| Path | Contents |
|---|---|
| `ALS_Deck.html` | The deck |
| `ALS_Deck.pdf` | PDF copy, without the presenter view |
| `ALS_Cues.js` | Presenter cues and target times |
| `ALS_Script.md` | Word-for-word script |
| `assets/sy-logo.svg` | Logo |
| `assets/agenda.png` | Agenda screenshot used in this README |
| `src/` | Sources and build scripts |
| `LICENSE`, `LICENSE-CODE` | Licences for the content and the code |

## Change the slides

Edit the files in `src/`, not `ALS_Deck.html`, which is overwritten by each build.

```sh
python3 src/build.py         # rebuild ALS_Deck.html (Python 3 only)
sh src/render_pdf.sh         # rebuild the HTML and the PDF (needs Google Chrome)
```

- `src/slides.html`: slide content
- `src/style.css`: styling
- `src/app.js`: navigation and presenter view
- `src/interactive.js`: live charts on slides 13 and 22
- `src/charts.py`: static charts. After editing it, run `pip install -r requirements.txt`, `python3 src/charts.py`, then the build.

All charts are illustrative and not calibrated to a real portfolio.

## Licence

Copyright (c) 2026 SY

- **Content** (slides, script, cues, charts and PDF): [Creative Commons Attribution 4.0 International (CC BY 4.0)](LICENSE). You can share and adapt it, including commercially, if you credit SY, link to the licence and say what you changed.
- **Code** (the build scripts, styling, and the JavaScript for the presenter view and live charts, including the copies built into `ALS_Deck.html`): [MIT](LICENSE-CODE).
- **Logo:** the SY logo is not covered by either licence. Please remove it from adapted versions.

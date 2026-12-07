# AI-Powered Research Workflows: live polls

Anonymous polls for the open discussion session, with a live results dashboard.

| Page | Link |
|---|---|
| Voting page (the QR code points here) | https://yixin-ylu.github.io/ai-research-workflow-polls/ |
| Results dashboard | https://yixin-ylu.github.io/ai-research-workflow-polls/dashboard.html |
| Dashboard preview with made-up data | https://yixin-ylu.github.io/ai-research-workflow-polls/dashboard.html?demo=1 |

![QR code](qr.png)

## Presenting the dashboard
- **All questions**: every result at once. Click any card to open it full-size.
- **Present**: one question at a time, with the QR code beside it. Use ← / → (or a clicker) to move between questions.
- **Q** opens the QR code full-screen, **Esc** closes it, **G** goes back to all questions.
- `dashboard.html#q6` opens straight at question 6.

## Setup (one time)
1. Create a Firebase project at https://console.firebase.google.com, then go to **Build → Realtime Database → Create Database** (locked mode).
2. Paste the contents of `database.rules.json` into the **Rules** tab and click **Publish**.
3. Put the database URL into `config.js` (`databaseURL`) and push.

## Results sets
- Answers are stored under `sessions/<session>/responses`. The `session` value lives in `config.js`.
- Add `?session=test` to either page to try things out without touching the real results.
- To export the data: Firebase console → Realtime Database → ⋮ → **Export JSON**.

## Editing the questions
The questions are in `questions.js` and come from `Discussion_Slides_A_Open_Group.tex`. If you change the QR target, regenerate the codes with `npm i qrcode && node tools/make_qr.mjs <url>`.

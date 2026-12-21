# Foreign-policy

Foreign policy and decision-making simulation, built on Lecture 10 ("Decision-Making and Foreign Policy", slides 18–35).

## Contents

- `simulation-knowledge-base.md`: the lecture concepts and the simulation's rules.
- `simulation/index.html`: **Veridia decision room**, a playable six-round simulation. Open the file in a browser. You lead the Republic of Veridia against the Kastoran Federation. Each round has a briefing (inputs), three advisers' options (decision-making), your choice (output) and a debrief linking the result to the lecture concepts (feedback).
- `hegemon/index.html`: **Hegemon**, a five-team foreign policy game for a class, about an hour. Teams draft a foreign policy from 20 sections modelled on real doctrines (US tariffs and export controls, the Global War on Terror, NATO Article 5, the Belt and Road Initiative, strategic autonomy and more). They then answer 16 escalating crises chosen by a moderator by negotiating, allying, sanctioning, isolating or attacking each other, and may change policy as a new administration after each crisis. First to 20 hegemony points becomes the global hegemon. Plays on one screen, or on phones: players join with a link from the claude.ai artifact: https://claude.ai/artifact/KWs2keyKJgDwYN2waDew39
- `saves/FPS1.json`: the **FPS1** Hegemon game file (three human teams plus Claude, host moderates). In the game: Setup → Load FPS1, or Open a game file. Players join at https://claude.ai/artifact/KWs2keyKJgDwYN2waDew39#join-FPS1. Instructions in `saves/FPS1.md`.
- `tools/hegemon-sweep.js`: plays bot games to check Hegemon's rules. Save the page's last script block as `game.js`, then run `node tools/hegemon-sweep.js game.js 400`.

## Saving a game

Progress is kept in the browser. **Copy save code** produces a code you can paste back with **Load from code**, on any device. To keep a game in the repo, put the code in a file under `saves/`.

## Working on it with Claude

From a chat in the Foreign Policy project, ask Claude to pull the repo, make the change, and push it to `main`.

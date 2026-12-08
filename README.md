# Thread Repair

A playable daily conversation-matching game. Run `npm install` and `npm run dev`, or run `npm test` and `npm run build` for validation.

The daily schedule uses UTC dates starting 1 December 2026 and a fixed, curated bank of 45 fictional puzzles (through 14 January 2027). It deliberately stops after the bank is exhausted instead of silently repeating puzzles; add reviewed puzzles to `src/puzzles.js` to extend the schedule. The museum only lists days that have passed. Twelve separate bonus rounds can be played after a result or from the home page; they do not reveal future daily puzzles or change daily scores. Bonus rounds resume from local storage and do not silently repeat after all have been completed.

## Current deployment limitations

This repository started empty. This implementation is a standalone browser game, **not yet a Devvit application**. Progress and achievements are saved in browser local storage, not to a Reddit account, so they do not sync across devices and may be lost if browser storage is cleared. Results and scores are computed on the client and are not suitable for competitive verification. Reddit posting, authenticated community statistics, moderation/submissions, voting, and shared backend storage are not implemented. The share dialog provides a truthful copy fallback and never claims a Reddit post was made. A production Reddit launch needs a Devvit app, server-side validation, Redis-backed account progress, approved permissions and an actual discussion/posting integration.

Content validation checks structural integrity and duplicate replies; editorial review is still needed to assess originality, ambiguity, and suitability before publishing. No player data is sent to a server by this standalone build.

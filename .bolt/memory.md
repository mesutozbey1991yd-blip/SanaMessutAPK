# Project memory

## Product intent & audience

- **SanaMessut** by Zehradgnozby Ux — vocabulary/word-learning app (earlier name "Sanasto9" is outdated), Vite + React via Bolt/StackBlitz.
- App includes a game list, playable game sessions, settings, listening settings, signup/account creation, word lists ("Tüm Kelimeler", "Favoriler"), and an onboarding/repair flow.
- Backend: remote Supabase (URL + anon key embedded in `src/lib/supabase.ts`, synced with `.env`).
- User communicates in Turkish; assistant responds in Turkish.
- User transfers project Bolt → GitHub → new Bolt accounts; cross-account portability is a core requirement.
- **FunEasyLearn-like mobile app goal: phase completed.** App is offline-capable and packaged for Android: Capacitor + Android platform installed, app id `com.sanamessut.app`, name "SanaMessut". APK phase explicitly requested and done (previously deferred).
- User consistently demands scoped changes: nothing outside requested edits may be altered or broken.

## Brand personality & voice

- User values non-breaking fixes, root-cause explanations, simple-language Turkish reports, and avoiding wasted tokens on repeat debugging.
- User explicitly requires honest test reporting: untested features must not be reported as working; not tested on a real Android device (stated in last report).
- If a response is cut off by token limits, user asks to resume from where it stopped — continue without restarting.

## Visual design & UX direction

- App shell: **top header bar** + **bottom navigation**; both hidden during active game sessions for immersion, restored on completion/exit; bars sized to game-bar height.
- **Bottom nav:** blue default for all tabs; selected tab distinguished by darker tone + light-blue background highlight.
- **Back buttons (finalized):** app-wide unified translucent light-blue background with thin blue border.
- "Listeler ve kelimeler" cards ("Tüm Kelimeler", "Favoriler"): icons left of title, reduced height to match other cards.
- Listening settings button on game screen: small, thin, less prominent; selected word-lists box uses light-blue background.
- Login screen has a **"Bağlantıyı test et"** self-diagnosis button for mismatched URL/key.
- **Repair button** appears only when a service worker controls the page; `index.html` has a startup script adapted for the new SW.
- Writing games show blue/green feedback flashes that auto-fade.
- Android app opens full-screen without browser UI; home-screen icon via APK install.

## Decisions, constraints & rationale

- Stack: **Vite + React**, Tailwind CSS, Lucide React icons, JSX, `@/` alias → `src/`. No extra UI packages (per `.bolt/prompt`).
- **"Failed to fetch" root cause (resolved twice):** embedded Supabase URL/key in `src/lib/supabase.ts` go stale on Bolt→GitHub→new-account transfers while `.env` holds current values. Fix pattern: overwrite embedded constants from `.env`, verify old URL gone from bundle, rebuild. Fix message stored in transfer guide. New account = new DB project, old data doesn't auto-transfer.
- **Speech speed persistence (fixed):** local device settings always take priority over remote; remote used only when no local record; auto voice selection never touches speed. Applies globally to all games; values read at each utterance.
- **Voice selection:** dropdowns show all device voices unfiltered, language in parentheses; Android TTS (device default) kept as-is.
- **Offline architecture (implemented):**
  - `public/sw.js`: caches app shell, JS/CSS, fonts, word images; **never caches Supabase data requests**.
  - `index.html`: startup script registers own SW, cleans old/foreign workers, reloads once only if a foreign worker was removed.
  - `src/lib/offlineStore.ts`: key-value device storage (Capacitor-compatible) for word/list snapshot + pending progress queue.
  - `LibraryContext.tsx`: opens with last cached data when offline; game results/progress written locally, auto-synced when online.
- Offline-capable: app open, all pages, games, tests, favoriting/status changes, progress, seen images, TTS (if device has offline voice pack). Still online-only: account creation/login, word add/delete/edit, AI image generation, cloud sync.
- **First-open requirement:** one online session needed for initial caching/login; thereafter fully offline.
- **Android packaging (completed this phase):** Capacitor + Android platform; web `dist` embedded in APK. Build outputs copied to project root for easy download: `SanaMessut.apk` (signed release, ~3.4 MB, direct-install), `SanaMessut-debug.apk`, `SanaMessut.aab` (unsigned, for Play Store). Signing key generated inside project; user must create/use their own key for Play release (Play App Signing recommended). TypeScript check and build verified after changes.
- **Play Store publishing left to user:** Play Console account, app listing (description, screenshots), privacy policy; AAB must be signed with user's own key.
- Builds verified after changes; hard refresh (Ctrl+Shift+R) for cache issues. Known pre-existing lint: 3 errors in the service worker file, unrelated to changes.

## Open questions & assumptions

- Real-device offline/APK behavior unverified — only build/code-level validation; user advised to test on phone: (1) app opens with internet off, (2) cached images visible, (3) TTS works.
- Whether the SW coexists cleanly with the repair button and Capacitor WebView context is untested.
- Sync conflict handling is basic (queue + replay); multi-device conflict/data-loss edge cases unconfirmed.
- Assumption: user will keep the transfer guide updated if URL/key change; guide untested on a fresh account (fix pattern succeeded twice).
- Assumption: unified back-button styling and speed-priority fix match expectations; confirmation pending after user testing.
- Next possible steps if requested: Play Store publishing support, real-device debugging of reported issues.
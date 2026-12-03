# Changelog

## 2.8.2 (3 December 2026)

### Changed
- **LureLens is open every day.** Ranked rounds and the online scoreboard no longer wait for Game Night: any level can be played ranked on any day. Game Night is still when the Th3 SpaceIO community plays together live, on Sundays at 7pm West Africa Time. Rounds with a channel, a topic or No timer are still practice. To restrict ranked rounds to Fridays and Sundays again, set `RESTRICT_TO_GAME_DAYS` in `src/lib/gameNight.ts`.

## 2.8.1 (1 December 2026)

### Changed
- **Game Night is now on Fridays and Sundays.** Ranked rounds and the online scoreboard open all day, midnight to midnight West Africa Time, on both days, and the community plays live on Sundays at 7pm. On other days the home screen shows the date of the next open day and practice stays open. The rule is in `src/lib/gameNight.ts`.

## 2.8.0 (13 November 2026)

### New
- **Certificate rounds.** A certificate now needs a certificate round at each level, started from the Progress page. Certificate rounds use 60 messages (20 per level) that are not in the public code: they are kept in a private repository and loaded only into the database. The server deals them one at a time, times each answer itself (no pause, and the clock keeps running across a reload), and shows only the final result, never which answers were right. Three tries per level a day; an account with a username is needed. The certificate check page says when every level was passed in a certificate round.
- **Practice every day.** Outside Game Night, rounds no longer stay locked: the same levels start as practice, saved to progress but not ranked. Ranked rounds and the online scoreboard stay on Fridays.
- **No timer** for practice: no clock, no pause needed, no speed points, never ranked.

### Changed
- Certificates earned before 2.8 still count, on this device and online. Games posted to the scoreboard from 2.8 on no longer back a new certificate; certificate rounds do.
- The practice panel is now "Practice options", with the No timer switch beside the channel and topic filters.


## 2.7.0 (13 November 2026)

### New
- **Red flags marked on the message.** After answering, the message stays on screen and every red flag (or sign it is safe) is highlighted on it with a number: the fake sender address, the button, the pressure line, the account name. The explanation sits beside it on laptops and below it on phones, numbered the same way, and tapping a number brings that spot into view. The verdict appears above the message instead of in a pop-up, and **Next message** stays at the bottom of the screen on phones. 499 of the game's 525 red flags and trust signs are marked; the rest are about things that aren't in the message, such as "you never ordered this".
- **Review any answer from your results.** Each row in **Review your answers** opens the message again with its flags marked and explained.
- **Replay my mistakes** plays just the messages you got wrong, as a practice round. It is never ranked, doesn't count towards the certificate, and works any day.
- **The classroom debrief marks the red flags** on the projected message when the answer is revealed.
- **30 new messages** (10 per level), bringing the bank to 140: Black Friday "deals", a fake end-of-year bonus letter, a scholarship fee scam, a "new number" message from Mum, a fake Moniepoint job interview, a PiggyVest withdrawal scare, a supplier lookalike domain with one swapped letter, a password-protected "assessment" zip, a fake company strike-off notice, a SIM swap text and an IT "VPN app" on WhatsApp, plus 15 genuine messages to set beside them. Four more have **Verify first** as the best answer.

### Changed
- **Rounds don't repeat messages.** Each round now prefers messages you haven't seen yet on this device, then those you saw longest ago, so a message only comes back once you've worked through the rest of the level. This also means retrying for the certificate brings fresh messages instead of ones you've memorised. Classroom rounds are unchanged.
- **Class codes made before 2.7 stop working,** because the message bank changed (codes are tied to it so a class never gets different messages from its facilitator). Create a new code for your next class.


## 2.6.0 (11 November 2026)

### New
- **LureLens in 3D.** A three.js scene now sits behind every page: the LureLens mark in 3D (the two Ls extruded in lavender around a glowing lime lens) beside the home headline, with email and chat cards drifting through the dark, a star field and a slowly travelling grid floor. The camera leans with your pointer and sinks as you scroll, and the headline turns to frosted glass over it. Other pages keep the mark small, in the corner.
- **Cards tilt in 3D** towards your mouse or trackpad, with a soft light that follows the pointer. Big panels tilt less than small cards. Sections swing into place as they appear, and screens tip in when you switch between them. The header logo turns over when you point at it.
- **It never gets in the way.** During a round the scene freezes and dims, and the message you're judging never tilts. It stays off with reduced motion, data saver, no WebGL, or a phone with 2 or fewer processor cores or 2 GB or less of memory, and it switches itself off if a device can't keep up. **3D effects** at the bottom of every page turns it on or off, and the choice is remembered. three.js loads separately after the page, only on devices that show 3D, and isn't part of the offline download.

### Changed
- **The opening scene takes its time:** about ten seconds instead of six, with a pause on each red flag, the stamp and the logo. The message now tips forward in 3D as it drops in and tips back as it breaks apart. Skipping works as before.

## 2.5.1 (11 November 2026)

### New
- **An opening scene.** Opening LureLens now plays a short scene before the home screen: an "urgent" bank message drops in, the lens sweeps across it and flags the look-alike sender, the pressure and the hidden link, the message is stamped LURE SPOTTED and breaks apart, and the lens flies to the centre as the LureLens logo draws itself around it. The name and "See the lure before it hooks you." appear, and the home screen opens out from the lens. It lasts about six seconds and plays once per browser tab.
- Any key, a tap or **Skip intro** ends it at once. It never holds up a class, certificate, big-screen or privacy link, and it doesn't play if your device asks for reduced motion. **Watch the intro** on the About page plays it again. The What's new note, when there is one, waits until it ends.

## 2.5.0 (8 November 2026)

### Changed
- **Public rounds open on Fridays only.** LureLens is played at Th3 SpaceIO's Game Night, so ranked and practice rounds now open from midnight to midnight West Africa Time every Friday. On other days the home screen says when the next Game Night is and links to it. The rule lives in `src/lib/gameNight.ts`; set `FRIDAY_ONLY` to `false` to open public play every day again.
- **Still open every day:** Classroom rounds (for trainers and staff training), certificate checks, the scoreboard, Progress, About and Privacy.

## 2.4.2 (31 October 2026)

### Changed
- **Cards and panels respond to your pointer.** Every card and panel takes a soft lavender edge glow when you point at it, whatever its own colour, and only the card you're on lights up. Like the buttons, this needs a mouse or trackpad.
- **Headings appear word by word.** Every page heading (About, Classroom, Scoreboard, Progress, Account, Privacy, the certificate check, Moderation, your results title and the big-screen boards) reveals one word after another. The small label above it comes first and the line below it follows. Each debrief question title reveals as you move between messages.
- **Long pages come in in order.** The sections of the Privacy notice, the Account page and the certificate check rise in one after another, and so does the "What you'll learn" list on About.
- All of it stays still if your device asks for reduced motion.

## 2.4.1 (29 October 2026)

### Changed
- **Every button shows it's under your pointer.** Main buttons brighten with a soft glow, secondary and quiet buttons take a lavender or deeper shade, and selected tabs, filters and level cards still change shade when you point at them. Menu items, the logo, slide dots and debrief question numbers respond too.
- **More motion across the game.** Screens slide in when you switch, cards and rows rise in one after another (results, progress, scoreboards, top players, About and the roadmap), accuracy bars grow into place, your results score counts up, and the score and streak pop as they change during a round. A streak of 3 or more turns the streak lime. All of it stays still if your device asks for reduced motion.
- **The About page shows the LureLens logo** beside the description of the game.
- The scoreboard's controls wrap neatly on the narrowest phones, and layouts were checked on phones turned sideways too.

### Fixed
- New releases show up on your next visit. Before, a browser could keep showing the previous version for up to 10 minutes after an update.

## 2.4.0 (29 October 2026)

### New
- **Moderation.** Moderators get a Moderation page from their Account. It lists recent online games, flags likely scripted ones (perfect and very fast), and hides a single score or a whole player from the scoreboard, class boards and certificate checks in a tap. Nothing is deleted, anything can be restored, and every change is logged with who, when and why. Moderators are added by hand in the database ([docs/online.md](docs/online.md#moderation)).
- **New home screen.** The headline is now a set of animated slides: the game, fake bank alerts, hijacked WhatsApp friends, one-time codes, live classes and certificates, each with a small illustration. They move on by themselves every 6 seconds and pause when you hover, tap or tab into them, when the page is in the background, or with the pause button. They don't move by themselves if your device asks for reduced motion. Swipe, the arrows or the dots change slides. **Play now** jumps to setting up your round, and **Run a class** opens Classroom.

### Changed
- The privacy notice explains the moderation record.
- Buttons respond to a press with a quick squeeze, and level cards lift on hover.
- Works from 320 px phones to wide screens: the menu fits on the smallest phones and on tablets, and thin buttons (the week/all-time switch, "See the full scoreboard", "Play Intermediate", Privacy and What's new) are taller and easier to tap.

## 2.3.1 (28 October 2026)

### Security
- **Security review** of the app, database, hosting and build: findings, fixes and accepted risks are in [docs/security-review.md](docs/security-review.md).
- Online history can't be used as free storage or flooded: games are capped at 8 KB, with limits per account, per quick-join account and overall.
- Quick-join accounts that never chose a username are removed after 7 days.
- Built pages carry a Content Security Policy and a referrer policy; the two inline scripts moved to `boot.js`.
- Test tooling upgraded (Vitest 5); `npm audit` reports no vulnerabilities.

### Accessibility
- Every screen checked with axe on laptop and phone sizes, and all 80 training emails checked for contrast.
- Keyboard hints on buttons and the counts in level settings are easier to read.
- Wide tables (scoreboards, recent games) can be scrolled with the keyboard and are announced by name.
- The "Passed" badge on certificates is announced properly by screen readers.
- Nine training emails had brand text or buttons too faint to read; their colours are adjusted. Which messages are phishing, and why, is unchanged.

### Reliability
- **Uptime alerts.** Every 30 minutes a check opens the game and the scoreboard. If either is down it opens one GitHub issue (which emails watchers) and closes it when they're back. It also keeps the free Supabase project awake, replacing the daily keep-alive.

## 2.3.0 (28 October 2026)

### New
- **Live class board.** In Classroom mode, signed-in players' results go straight to the facilitator's class board as they finish, with no result lines to paste. The facilitator's panel and the debrief update live, showing how the class answered each message.
- **Class big screen.** "Big screen" in Classroom mode (or `?live&class=<code>`) shows just that room's players, ranked as they finish, with the class code and a QR code to join.
- Players joining a class are prompted to sign in or quick join first, and come back to the class with their code still filled in.
- **Roadmap** on the About page: where LureLens is going, phase by phase, from today's free game to organisations, real-world practice and scale across Africa.

### Changed
- **New main address: [thespaceio.github.io/LureLens](https://thespaceio.github.io/LureLens/).** Share cards, certificates and their check links, the big-screen QR codes and link previews now use it. lurelens.netlify.app still works but may lag behind, because Netlify's free plan limits how often it updates.
- Result lines still work for players without internet: they send their line and the facilitator pastes it in. Pasted players appear alongside online ones.

## 2.2.0 (27 October 2026)

### New
- **Accounts.** Sign in with your email and a 6-digit code, no password. Choose a public username that nobody else can use, and optionally add your full name (for certificates) and your school or organisation.
- **Quick join.** In a class or at an event, players can join with just a username and post to the live scoreboard straight away, no email needed. The account stays on that device until they add an email to keep it.
- **Your progress on every device.** Signed-in games are saved to your account and appear on any device you sign in on. Games played before signing in can be added to your account.
- **Live online scoreboard.** New scores appear within seconds, with a "Live" indicator. Posting needs an account, so names can't be impersonated.
- **Top players this week** on the home screen, and a **big-screen view** for projectors at classes and events (`?live`), with a QR code to join.
- **Certificates tied to your account**, using your full name, and shown as account-backed on the check page.
- **Privacy notice** (`?privacy`), and **delete my account**, which removes everything stored online.

### Fixed
- Names written with Yoruba and Igbo letters (ọ, ẹ, ṣ, ụ, ị and tone marks) were refused online. They're now accepted everywhere.

## 2.1.0 (26 October 2026)

### New
- **Online scoreboard.** After a ranked game, players can tap "Post to the online scoreboard" to see how they rank against everyone, this week or all time. Nothing is sent unless they tap it, and only the player name, scores and dates are stored. The server works the score out from the answers, so made-up scores can't be posted.
- **Checkable certificates.** "Make it checkable online" registers a certificate, and anyone can confirm it on the new **Check a certificate** page. The LinkedIn link now points to that check.

### Changed
- The game keeps answer times to a tenth of a second, the same precision the server checks, so both always show the same score.
- The "What's new" note now shows what changed since your last visit, and still explains the rename to anyone returning from the PhishGuard days.

## 2.0.0 (26 October 2026)

PhishGuard is now **LureLens**: a new name, a new brand, and the move from a side project to a phishing-awareness app built for real classrooms, teams and communities. Saved scores and progress carry over automatically, and old PhishGuard links redirect to the new site.

### New
- **SMS and WhatsApp scams.** 30 new scenarios (15 text messages, 15 WhatsApp chats) alongside 80 emails: spoofed bank sender IDs, OTP tricks, delivery fees, hijacked friends asking for money, fake suppliers changing bank details. Every mixed round includes at least two texts or chats, and links in them can be inspected safely.
- **Classroom mode.** A facilitator creates a class code, link or QR code; everyone who joins plays the same 10 messages in the same order. Players send back a one-line result, the facilitator pastes the lines in for a class table and the most-missed messages, then runs a projector debrief that reveals each answer after the room has voted. No server or sign-up.
- **Verify first.** A third answer for "I'd check through the official app or a number I trust". It scores 0 points but never resets the streak, counts as correct on the messages where checking first is the real best move, and always shows how to verify that kind of message.
- **Certificate.** Score at least 80% in a full round of every level to earn an A4 certificate with your name, each level's result and a reference. Download it, share it, or add it to LinkedIn.
- **Share your result** as a branded image card, straight to WhatsApp, LinkedIn or X.
- **Report a mistake** from any explanation: it opens a pre-filled GitHub issue or an email naming the exact message.
- **Pause.** Stops the clock and hides the message; switching apps pauses automatically.
- **Practice by channel or topic.** Practice rounds count towards progress but not the scoreboard.
- **What's new** note for returning players, and the app version on the About page.

### Changed
- **New name and brand.** Two interlocking Ls for Lure and Lens, each with an "s" for SpaceIO, framing a lime lens. New colours, type, app icons and link previews.
- **Nigerian scenarios throughout.** The American bank and shopping emails were replaced with what people in Nigeria actually receive: CBN and BVN scams, OPay and Kuda lookalikes, JAMB and NYSC, Remita, payroll and supplier fraud.
- **Content checked.** Every real sender domain and every "the real domain is X" claim was checked against the organisation's own website, and the corrections are recorded in `docs/content-review.md`. All phone numbers in the game are fictional.
- **Phone layout.** The header is a compact tab bar on phones and small tablets.

### Fixed
- The game works offline from the first visit (it used to show a blank page).
- Practice rounds no longer appear on the scoreboard, ranks or personal bests.
- Link inspection no longer breaks on `mailto:` links, and emails never load remote images.

### Under the hood
- Unit tests (53) for rounds, scoring, class codes, the certificate and the message bank, plus `npm run check:data`, all run before every deploy.
- 50 unused UI components and 37 unused packages removed; `npm audit` reports no known vulnerabilities in the app's dependencies.

## 1.0.0 (October 2026)

First public release, as **PhishGuard**: a timed phishing-detection game with Beginner, Intermediate and Advanced levels, scoring with speed and streak bonuses, feedback after every answer, a per-device scoreboard and a progress dashboard.

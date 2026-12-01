import { useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { CalendarDays, Check, Play, Timer } from 'lucide-react';
import { Button } from '@/components/ui/button';
import HeroSlides from '@/components/DifficultySelector/HeroSlides';
import { Input } from '@/components/ui/input';
import { categoryCounts, channelCounts, emailsFor } from '@/lib/game';
import { GAME_NIGHT_URL } from '@/lib/gameNight';
import { bestScore } from '@/lib/stats';
import { CATEGORIES, CHANNELS, LEVELS, LEVEL_ORDER, PLAYER } from '@/types';
import type { CategoryId, Channel, GameSession, Level } from '@/types';

interface DifficultySelectorProps {
  playerName: string;
  sessions: GameSession[];
  initialLevel?: Level;
  onNameChange: (name: string) => void;
  onStart: (level: Level, categories: CategoryId[], channels: Channel[], options?: { untimed?: boolean }) => void;
  /** Signed in: play under the account's username. */
  lockedName?: string;
  onAccount?: () => void;
  /** Shown under the start button, e.g. the live top players. */
  extra?: ReactNode;
  /** Opens Classroom mode (from the hero's "Run a class"). */
  onClassroom?: () => void;
  /** Set outside Game Night: the next Friday ("Friday 13 November"). Until then rounds are practice, not ranked. */
  closedUntil?: string;
}

const LEVEL_ACCENT: Record<Level, string> = {
  beginner: 'text-primary border-primary',
  intermediate: 'text-lavender border-lavender',
  advanced: 'text-muted-foreground border-muted-foreground',
};

export function DifficultySelector({ playerName, sessions, initialLevel, onNameChange, onStart, lockedName, onAccount, extra, onClassroom, closedUntil }: DifficultySelectorProps) {
  const [level, setLevel] = useState<Level>(initialLevel ?? 'beginner');
  const [categories, setCategories] = useState<CategoryId[]>([]);
  const [channels, setChannels] = useState<Channel[]>([]);
  const [nameError, setNameError] = useState(false);
  // Practice only: no clock, no speed points.
  const [untimed, setUntimed] = useState(false);
  const practice = Boolean(closedUntil) || untimed || categories.length > 0 || channels.length > 0;

  const counts = useMemo(() => categoryCounts(level), [level]);
  const chCounts = useMemo(() => channelCounts(level), [level]);
  const available = useMemo(() => emailsFor(level, categories, channels).length, [level, categories, channels]);
  const rounds = Math.min(LEVELS[level].rounds, available);

  const selectLevel = (l: Level) => {
    setLevel(l);
    // Drop categories that don't exist at the new level.
    const c = categoryCounts(l);
    setCategories(prev => prev.filter(id => (c[id] ?? 0) > 0));
  };

  const toggleCategory = (id: CategoryId) =>
    setCategories(prev => (prev.includes(id) ? prev.filter(c => c !== id) : [...prev, id]));

  const toggleChannel = (id: Channel) =>
    setChannels(prev => (prev.includes(id) ? prev.filter(c => c !== id) : [...prev, id]));

  const start = () => {
    if (!lockedName && !playerName.trim()) {
      setNameError(true);
      document.getElementById('player-name')?.focus();
      return;
    }
    onStart(level, categories, channels, { untimed });
  };

  /** "Play now" in the hero: bring the round's setup into view, ready to type or pick. */
  const toSetup = () => {
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    document.getElementById('round-setup')?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    const target = document.getElementById(lockedName ? 'start-round' : 'player-name');
    window.setTimeout(() => target?.focus({ preventScroll: true }), reduce ? 0 : 450);
  };

  return (
    <div className="mx-auto w-full max-w-5xl space-y-8">
      <HeroSlides onPlay={toSetup} onClassroom={onClassroom} />

      <motion.section
        id="round-setup"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="scroll-mt-24 space-y-2"
      >
        <h2 className="text-2xl font-bold sm:text-3xl">Set up your round</h2>
        <p className="max-w-3xl text-base text-muted-foreground">
          You're <strong className="text-foreground">{PLAYER.name}</strong>, an analyst at {PLAYER.company} (
          <span className="font-mono text-sm">{PLAYER.domain}</span>). Emails, texts and WhatsApp messages land on your phone and in your inbox one at a time. Decide
          which are <span className="rounded bg-primary/15 px-1.5 font-semibold text-primary">legitimate</span> and which
          are <span className="rounded bg-destructive/15 px-1.5 font-semibold text-destructive">phishing</span>. Faster
          correct answers score more.
        </p>
      </motion.section>

      {lockedName ? (
        <p className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground" data-testid="playing-as">
          Playing as <strong className="rounded-md bg-card px-2 py-1 text-base text-foreground">{lockedName}</strong>
          {onAccount && (
            <button type="button" onClick={onAccount} className="text-lavender underline underline-offset-2 hover:text-foreground">
              Account
            </button>
          )}
        </p>
      ) : (
      <div className="max-w-sm space-y-2">
        <label htmlFor="player-name" className="text-sm text-muted-foreground">
          Your name for the scoreboard
          {onAccount && (
            <>
              {' '}·{' '}
              <button type="button" onClick={onAccount} className="text-lavender underline underline-offset-2 hover:text-foreground">
                or sign in to reserve it
              </button>
            </>
          )}
        </label>
        <Input
          id="player-name"
          value={playerName}
          maxLength={24}
          placeholder="e.g. Faith"
          aria-invalid={nameError}
          className={`h-11 bg-card ${nameError ? 'border-destructive' : ''}`}
          onChange={e => {
            onNameChange(e.target.value);
            if (e.target.value.trim()) setNameError(false);
          }}
          onKeyDown={e => e.key === 'Enter' && start()}
        />
        {nameError && <p className="text-sm text-destructive">Enter a name to start.</p>}
      </div>
      )}

      <div className="grid gap-4 md:grid-cols-3" role="radiogroup" aria-label="Difficulty">
        {LEVEL_ORDER.map((id, i) => {
          const cfg = LEVELS[id];
          const selected = level === id;
          const best = playerName.trim() ? bestScore(sessions, playerName, id) : 0;
          return (
            <motion.button
              key={id}
              type="button"
              role="radio"
              aria-checked={selected}
              data-level={id}
              data-no-press
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => selectLevel(id)}
              className={`flex flex-col gap-3 rounded-xl border bg-card p-5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-primary ${
                selected ? 'border-primary ring-1 ring-primary hover:bg-primary/[0.06]' : 'border-border hover:border-primary/50 hover:bg-secondary/40'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className={`rounded-full border px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-[0.1em] ${LEVEL_ACCENT[id]}`}>
                  {cfg.label}
                </span>
                {selected ? (
                  <span className="grid size-6 place-items-center rounded-full bg-primary text-primary-foreground">
                    <Check className="size-4" />
                  </span>
                ) : (
                  <span className="flex items-center gap-1 font-mono text-xs text-muted-foreground">
                    <Timer className="size-3.5" /> {cfg.seconds}s
                  </span>
                )}
              </div>
              <h3 className="text-lg font-semibold">{cfg.tagline}</h3>
              <p className="text-sm text-muted-foreground">{cfg.description}</p>
              <ul className="flex flex-wrap gap-1.5 text-xs text-muted-foreground">
                <li className="rounded-md bg-background/60 px-2 py-1">{cfg.seconds}s per message</li>
                <li className="rounded-md bg-background/60 px-2 py-1">×{cfg.multiplier} points</li>
                <li className="rounded-md bg-background/60 px-2 py-1">
                  Your best: <strong className="text-foreground">{best ? best.toLocaleString() : '–'}</strong>
                </li>
              </ul>
            </motion.button>
          );
        })}
      </div>

      <section className="rounded-xl border border-border bg-card p-5">
        <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-semibold">Practice options: a channel, a topic or no timer (not ranked)</h2>
          <span className="font-mono text-xs text-muted-foreground">
            {available} message{available === 1 ? '' : 's'} available
          </span>
        </div>
        <div className="mb-3 flex flex-wrap gap-2" role="group" aria-label="Channels">
          <button
            type="button"
            aria-pressed={channels.length === 0}
            onClick={() => setChannels([])}
            className={`rounded-full border px-3.5 py-1.5 text-sm transition-colors ${
              channels.length === 0 ? 'border-primary bg-primary text-primary-foreground hover:bg-primary/85' : 'border-border hover:border-primary/50 hover:bg-primary/10'
            }`}
          >
            All channels
          </button>
          {(Object.keys(CHANNELS) as Channel[]).map(id => {
            const on = channels.includes(id);
            return (
              <button
                key={id}
                type="button"
                aria-pressed={on}
                disabled={chCounts[id] === 0}
                onClick={() => toggleChannel(id)}
                className={`rounded-full border px-3.5 py-1.5 text-sm transition-colors disabled:cursor-not-allowed disabled:opacity-35 ${
                  on ? 'border-lavender bg-lavender text-primary-foreground hover:bg-lavender/85' : 'border-border hover:border-lavender/60 hover:bg-lavender/10'
                }`}
              >
                {CHANNELS[id].label} <span className="opacity-70">({chCounts[id]})</span>
              </button>
            );
          })}
        </div>
        <div className="mb-3 flex flex-wrap gap-2" role="group" aria-label="Topics">
          <button
            type="button"
            aria-pressed={categories.length === 0}
            onClick={() => setCategories([])}
            className={`rounded-full border px-3.5 py-1.5 text-sm transition-colors ${
              categories.length === 0 ? 'border-primary bg-primary text-primary-foreground hover:bg-primary/85' : 'border-border hover:border-primary/50 hover:bg-primary/10'
            }`}
          >
            All topics
          </button>
          {(Object.keys(CATEGORIES) as CategoryId[]).map(id => {
            const count = counts[id] ?? 0;
            const on = categories.includes(id);
            return (
              <button
                key={id}
                type="button"
                aria-pressed={on}
                disabled={count === 0}
                title={CATEGORIES[id].description}
                onClick={() => toggleCategory(id)}
                className={`rounded-full border px-3.5 py-1.5 text-sm transition-colors disabled:cursor-not-allowed disabled:opacity-35 ${
                  on ? 'border-primary bg-primary text-primary-foreground hover:bg-primary/85' : 'border-border hover:border-primary/50 hover:bg-primary/10'
                }`}
              >
                {CATEGORIES[id].label} <span className="opacity-70">({count})</span>
              </button>
            );
          })}
        </div>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-border pt-3">
          <button
            type="button"
            aria-pressed={untimed}
            onClick={() => setUntimed(u => !u)}
            data-testid="untimed-toggle"
            className={`rounded-full border px-3.5 py-1.5 text-sm transition-colors ${
              untimed ? 'border-lavender bg-lavender text-primary-foreground hover:bg-lavender/85' : 'border-border hover:border-lavender/60 hover:bg-lavender/10'
            }`}
          >
            No timer
          </button>
          <span className="text-xs text-muted-foreground">Take as long as you need. Practice only: no speed points, and it isn't ranked.</span>
        </div>
      </section>

      {closedUntil && (
        <section id="game-night-closed" role="status" className="rounded-xl border border-primary/40 bg-primary/10 p-5 text-center sm:p-6">
          <CalendarDays className="mx-auto mb-2 size-7 text-primary" aria-hidden="true" />
          <h2 className="text-lg font-semibold text-foreground">Ranked rounds open on Fridays and Sundays. Practice is open now.</h2>
          <p className="mx-auto mt-2 max-w-prose text-sm text-muted-foreground">
            Rounds you play today count towards your progress, not the scoreboard. The next Game Night is{' '}
            <strong className="text-foreground">{closedUntil}</strong>: ranked rounds open all day, from midnight to midnight West Africa
            Time, and the Th3 SpaceIO community plays together live on Sundays at 7pm.
          </p>
          <p className="mx-auto mt-2 max-w-prose text-sm text-muted-foreground">
            Running a class or staff training?{' '}
            {onClassroom ? (
              <button type="button" onClick={onClassroom} className="font-medium text-foreground underline decoration-primary/60 underline-offset-4 hover:decoration-primary">
                Classroom mode
              </button>
            ) : (
              'Classroom mode'
            )}{' '}
            works any day, and so do certificate rounds (see Progress).
          </p>
          <div className="mt-4 flex justify-center">
            <Button asChild variant="outline" size="lg" className="h-11 w-full gap-2 bg-transparent sm:w-auto">
              <a href={GAME_NIGHT_URL} rel="noopener">Join Game Night</a>
            </Button>
          </div>
        </section>
      )}
      <div className="flex flex-col items-center gap-2">
        <Button id="start-round" size="lg" onClick={start} disabled={rounds === 0} className="h-12 w-full gap-2 px-10 text-base font-semibold sm:w-auto">
          <Play className="size-5" />
          Start {LEVELS[level].label}{practice ? ' practice' : ''}
        </Button>
        <p className="text-xs text-muted-foreground">
          {rounds} messages · {untimed ? 'no timer' : `${LEVELS[level].seconds}s each`}
          {practice ? ' · practice, not ranked' : ''}
        </p>
      </div>

      {extra}

      <section className="rounded-xl border border-dashed border-border p-5 text-sm text-muted-foreground">
        <h2 className="mb-2 font-semibold text-foreground">How scoring works</h2>
        <ul className="list-disc space-y-1 pl-5">
          <li><strong className="text-foreground">100 points</strong> per correct answer, plus up to <strong className="text-foreground">50</strong> for speed.</li>
          <li>Intermediate scores <strong className="text-foreground">×1.5</strong>, Advanced <strong className="text-foreground">×2</strong>.</li>
          <li>From <strong className="text-foreground">3 correct in a row</strong>, every further correct answer adds <strong className="text-foreground">+50</strong>.</li>
          <li>Running out of time or skipping scores 0 and resets your streak.</li>
          <li>
            <strong className="text-foreground">Verify first</strong> means you'd check through the official app or a number
            you trust. It scores 0 points but never resets your streak. Where checking really is the best move (a payment
            change, a boss or friend asking for money), it also counts as correct.
          </li>
          <li>Need a moment? <strong className="text-foreground">Pause</strong> stops the clock and hides the message. Switching apps pauses automatically.</li>
          <li>Ranked rounds open on Fridays and Sundays (Game Night). Any other day, and any round with a channel, topic or <strong className="text-foreground">No timer</strong>, is practice: it counts towards your progress but not the scoreboard.</li>
          <li>Score <strong className="text-foreground">80% or more in a certificate round at every level</strong> to earn a LureLens certificate (see Progress).</li>
          <li>Shortcuts: <kbd className="font-mono">L</kbd> legitimate, <kbd className="font-mono">P</kbd> phishing, <kbd className="font-mono">V</kbd> verify first, <kbd className="font-mono">S</kbd> skip, <kbd className="font-mono">Enter</kbd> next.</li>
        </ul>
      </section>
    </div>
  );
}

export default DifficultySelector;

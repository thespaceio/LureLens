// Game Night: the Th3 SpaceIO community plays together live on Sundays at 7pm
// West Africa Time (WAT, UTC+1 all year, no daylight saving).
//
// Public play is open every day, ranked included. To restrict ranked rounds to
// Game Night days again (Fridays and Sundays, midnight to midnight WAT), set
// RESTRICT_TO_GAME_DAYS to true.
export const RESTRICT_TO_GAME_DAYS = false;

/** Where people find Game Night and the community. */
export const GAME_NIGHT_URL = 'https://th3spaceio.pages.dev/game-night';

const WAT_OFFSET_MS = 60 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;
const SUNDAY = 0;
const FRIDAY = 5;
/** The days of the week that public rounds open, in WAT. */
const GAME_DAYS = [FRIDAY, SUNDAY];
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

/** WAT wall-clock time: read the UTC fields of the returned date. */
function wat(now: number): Date {
  return new Date(now + WAT_OFFSET_MS);
}

/** True when ranked rounds are open: always, unless RESTRICT_TO_GAME_DAYS is on, then any time on a Friday or Sunday, WAT. */
export function isGameNight(now: number = Date.now(), restricted: boolean = RESTRICT_TO_GAME_DAYS): boolean {
  if (!restricted) return true;
  return GAME_DAYS.includes(wat(now).getUTCDay());
}

/** The moment the next open day starts in WAT (as a real instant). Today counts if it is a game day. */
export function nextGameNight(now: number = Date.now()): Date {
  const w = wat(now);
  const daysUntil = Math.min(...GAME_DAYS.map(d => (d - w.getUTCDay() + 7) % 7));
  const startWat = Date.UTC(w.getUTCFullYear(), w.getUTCMonth(), w.getUTCDate()) + daysUntil * DAY_MS;
  return new Date(startWat - WAT_OFFSET_MS);
}

/** "Sunday 8 November", the next Game Night's date as people read it in Nigeria. */
export function nextGameNightLabel(now: number = Date.now()): string {
  const d = wat(nextGameNight(now).getTime());
  return `${DAYS[d.getUTCDay()]} ${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]}`;
}

import { useEffect, useState } from 'react';
import clsx from 'clsx';
import { WAIT_LEVEL_LABEL, formatDuration, minutesSince, waitLevel } from './format';

/** Re-renders its subscribers every 30 s so wait times stay current. */
export function useNow(intervalMs = 30_000): number {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), intervalMs);
    return () => window.clearInterval(timer);
  }, [intervalMs]);
  return now;
}

/** Minutes since arrival with a text level ("On track", "Waiting", "Long wait"), so the color is never the only cue. */
export function WaitTime({ since, now }: { since?: string; now: number }) {
  const minutes = minutesSince(since, now);
  if (minutes == null) return null;
  const level = waitLevel(minutes);
  return (
    <span className={clsx('cc-wait', `cc-wait--${level}`)}>
      <span className="cc-wait__time">{formatDuration(minutes)}</span>
      <span className="cc-wait__level">{WAIT_LEVEL_LABEL[level]}</span>
    </span>
  );
}

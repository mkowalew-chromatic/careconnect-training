import clsx from 'clsx';
import './Timeline.css';

export interface TimelineEvent {
  id: string;
  /** Display text, e.g. "2:14 PM" or "Yesterday". */
  time: string;
  /** Machine-readable time (ISO 8601). When every event has one, the timeline orders itself newest first. */
  dateTime?: string;
  title: string;
  description?: string;
  variant?: 'default' | 'clinical' | 'system';
}

export interface TimelineProps {
  /** Newest first. Events with `dateTime` are sorted newest first regardless of the order given. */
  events: TimelineEvent[];
  /** Tag the newest event "Latest". */
  markLatest?: boolean;
}

function newestFirst(events: TimelineEvent[]): TimelineEvent[] {
  if (!events.every((e) => e.dateTime)) return events;
  return [...events].sort((a, b) => new Date(b.dateTime!).getTime() - new Date(a.dateTime!).getTime());
}

export function Timeline({ events, markLatest = true }: TimelineProps) {
  const ordered = newestFirst(events);
  return (
    <ol className="cc-timeline">
      {ordered.map((event, i) => (
        <li
          key={event.id}
          className={clsx('cc-timeline__item', event.variant && `cc-timeline__item--${event.variant}`)}
        >
          <div className="cc-timeline__marker" aria-hidden />
          <div className="cc-timeline__content">
            <div className="cc-timeline__meta">
              <time dateTime={event.dateTime}>{event.time}</time>
              {markLatest && i === 0 && <span className="cc-timeline__badge">Latest</span>}
            </div>
            <p className="cc-timeline__title">{event.title}</p>
            {event.description && <p className="cc-timeline__description">{event.description}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}

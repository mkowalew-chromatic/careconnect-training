import type { TimeSlot } from '@careconnect/api-client';

const dayLabel = new Intl.DateTimeFormat('en-US', { weekday: 'long', month: 'short', day: 'numeric' });
const timeLabel = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit' });
const dayKey = (d: Date) => d.toLocaleDateString('en-CA');

export interface TimeSlotPickerProps {
  slots: TimeSlot[];
  selectedId?: string;
  onSelect: (slot: TimeSlot) => void;
}

/** Bookable times grouped by day. Past and unavailable slots are never offered. */
export function TimeSlotPicker({ slots, selectedId, onSelect }: TimeSlotPickerProps) {
  const now = Date.now();
  const days = new Map<string, { label: string; slots: TimeSlot[] }>();
  [...slots]
    .filter((s) => s.available && new Date(s.startTime).getTime() > now)
    .sort((a, b) => a.startTime.localeCompare(b.startTime))
    .forEach((s) => {
      const d = new Date(s.startTime);
      const k = dayKey(d);
      if (!days.has(k)) days.set(k, { label: dayLabel.format(d), slots: [] });
      days.get(k)!.slots.push(s);
    });

  if (days.size === 0) return <p className="time-slot-empty">No times are open right now.</p>;

  return (
    <div className="time-slot-days">
      {[...days.entries()].map(([k, day]) => (
        <section key={k} className="time-slot-day" aria-labelledby={`day-${k}`}>
          <h2 id={`day-${k}`} className="time-slot-day__title">
            {day.label}
          </h2>
          <div className="time-slot-grid">
            {day.slots.map((slot) => {
              const selected = slot.id === selectedId;
              return (
                <button
                  key={slot.id}
                  type="button"
                  aria-pressed={selected}
                  className={`time-slot ${selected ? 'time-slot--selected' : ''}`}
                  onClick={() => onSelect(slot)}
                >
                  <span className="time-slot__time">{timeLabel.format(new Date(slot.startTime))}</span>
                  <span className="time-slot__provider">{slot.provider}</span>
                </button>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}

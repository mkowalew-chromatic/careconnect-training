const STEPS = ['Visit', 'Time', 'Your details', 'Review'] as const;

/** Booking progress, shown on every booking step. The bars are decorative; the text carries the step. */
export function StepIndicator({ step }: { step: 1 | 2 | 3 | 4 }) {
  return (
    <div className="portal-steps">
      <p className="portal-steps__label">
        Step {step} of {STEPS.length} · {STEPS[step - 1]}
      </p>
      <div className="portal-step-indicator" aria-hidden="true">
        {STEPS.map((name, i) => {
          const s = i + 1;
          return (
            <div
              key={name}
              className={`portal-step ${s < step ? 'portal-step--completed' : s === step ? 'portal-step--active' : ''}`}
            />
          );
        })}
      </div>
    </div>
  );
}

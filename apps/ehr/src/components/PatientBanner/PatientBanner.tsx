import clsx from 'clsx';
import type { HTMLAttributes, ReactNode } from 'react';
import type { AllergyEntry, AllergyStatus } from '@careconnect/types';
import { Avatar } from '@careconnect/design-system';
import { Badge } from '@careconnect/design-system';
import './PatientBanner.css';

export interface PatientBannerAllergies {
  status: AllergyStatus;
  entries: AllergyEntry[];
}

export interface PatientBannerProps extends HTMLAttributes<HTMLDivElement> {
  name: string;
  mrn: string;
  dob: string;
  age: number;
  /** Omitted from the summary line when empty. */
  sex: string;
  status?: 'in-office' | 'prebooked' | 'completed' | 'cancelled';
  /** Overrides the status badge text, shown in sentence case. */
  statusLabel?: string;
  alerts?: string[];
  actions?: ReactNode;
  /** Heading level for the patient name. Use h1 when the banner is the page heading. */
  headingLevel?: 'h1' | 'h2';
  /** Extra summary row under the demographics, such as the visit reason. */
  details?: ReactNode;
  /**
   * Persistent allergy band. Shows recorded allergies, "No known drug
   * allergies", or a warning that allergies were never recorded. Omit to hide.
   */
  allergies?: PatientBannerAllergies;
}

function allergyText(entry: AllergyEntry) {
  const extra = [entry.reaction, entry.severity && entry.severity !== 'unknown' ? entry.severity : undefined]
    .filter(Boolean)
    .join(', ');
  return extra ? `${entry.substance} (${extra})` : entry.substance;
}

export function PatientBanner({
  name,
  mrn,
  dob,
  age,
  sex,
  status = 'in-office',
  statusLabel,
  alerts = [],
  actions,
  headingLevel = 'h2',
  details,
  allergies,
  className,
  ...props
}: PatientBannerProps) {
  const Heading = headingLevel;
  return (
    <div className={clsx('cc-patient-banner', className)} {...props}>
      <Avatar name={name} size="lg" />
      <div className="cc-patient-banner__info">
        <div className="cc-patient-banner__row">
          <Heading className="cc-patient-banner__name">{name}</Heading>
          <Badge variant={status} dot className={clsx(statusLabel && 'cc-patient-banner__status--label')}>
            {statusLabel ?? status.replace('-', ' ')}
          </Badge>
        </div>
        <p className="cc-patient-banner__meta">
          MRN {mrn} · DOB {dob} ({age}y){sex ? ` · ${sex}` : ''}
        </p>
        {details && <div className="cc-patient-banner__details">{details}</div>}
        {alerts.length > 0 && (
          <div className="cc-patient-banner__alerts">
            {alerts.map((a) => (
              <span key={a} className="cc-patient-banner__alert">
                {a}
              </span>
            ))}
          </div>
        )}
        {allergies && (
          <div
            className={clsx('cc-patient-banner__allergies', `cc-patient-banner__allergies--${allergies.status}`)}
            role="note"
            aria-label="Allergies"
          >
            {allergies.status !== 'nkda' && (
              <svg
                className="cc-patient-banner__allergies-icon"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                focusable="false"
              >
                <path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" />
                <path d="M12 9v4" />
                <path d="M12 17h.01" />
              </svg>
            )}
            <span className="cc-patient-banner__allergies-label">Allergies</span>
            <span className="cc-patient-banner__allergies-list">
              {allergies.status === 'recorded'
                ? allergies.entries.map(allergyText).join(' · ')
                : allergies.status === 'nkda'
                  ? 'No known drug allergies'
                  : 'Not recorded. Review allergies before prescribing.'}
            </span>
          </div>
        )}
      </div>
      {actions && <div className="cc-patient-banner__actions">{actions}</div>}
    </div>
  );
}

import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { api } from '@careconnect/api-client';
import { Alert, Button, Card, CardContent } from '@careconnect/design-system';
import { PortalPage } from '../components/PortalPage';
import { StepIndicator } from '../components/StepIndicator';
import { errorMessage } from '../lib/errors';

const when = new Intl.DateTimeFormat('en-US', {
  weekday: 'long',
  month: 'short',
  day: 'numeric',
  hour: 'numeric',
  minute: '2-digit',
});

export function ReviewPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const isVirtual = searchParams.get('mode') === 'virtual';
  const get = (k: string) => searchParams.get(k)?.trim() || '';

  const reason = get('reason');
  const slotTime = get('slotTime');
  const slot = slotTime ? new Date(slotTime) : null;
  const slotValid = !!slot && !Number.isNaN(slot.getTime()) && slot.getTime() > Date.now();
  const firstName = get('firstName');
  const lastName = get('lastName');
  const dob = get('dob');

  // Every value the booking needs, with the step that collects it. Nothing is invented on the patient's behalf.
  const missing = [
    !reason && { label: 'a reason for the visit', to: `/book?${searchParams}` },
    !slotValid && {
      label: slot ? 'a time that hasn’t already passed' : 'a time',
      to: `/book/time?${searchParams}`,
    },
    (!firstName || !lastName || !dob) && {
      label: 'the patient’s name and date of birth',
      to: `/book/info?${searchParams}`,
    },
  ].filter(Boolean) as { label: string; to: string }[];

  const confirm = async () => {
    if (missing.length || loading) return;
    setLoading(true);
    setError(null);
    try {
      const appt = await api.bookAppointment({
        firstName,
        lastName,
        dateOfBirth: dob,
        phone: get('phone'),
        email: get('email'),
        reasonForVisit: reason,
        serviceMode: isVirtual ? 'virtual' : 'in-person',
        scheduledTime: slotTime,
        locationId: get('locationId') || undefined,
        providerId: get('providerId') || undefined,
      });
      navigate(`/book/confirmed?appointmentId=${appt.id}`);
    } catch (e) {
      setError(
        errorMessage(
          e,
          'We couldn’t confirm your booking. Your choices are saved here. Check your visits before trying again, or pick another time.',
        ),
      );
      setLoading(false);
    }
  };

  const place = isVirtual ? 'Video visit' : get('location') || 'Main Clinic';
  const rows: { term: string; value: string; to: string }[] = [
    { term: 'Visit', value: `${isVirtual ? 'Virtual' : 'In person'} · ${place}`, to: `/book?${searchParams}` },
    { term: 'Reason', value: reason || 'Not chosen', to: `/book?${searchParams}` },
    { term: 'Time', value: slotValid ? when.format(slot!) : 'Not chosen', to: `/book/time?${searchParams}` },
    {
      term: 'Patient',
      value: firstName || lastName ? `${firstName} ${lastName}`.trim() : 'Not entered',
      to: `/book/info?${searchParams}`,
    },
  ];

  return (
    <PortalPage lead={<StepIndicator step={4} />} title="Review your visit" subtitle="Check the details, then confirm.">
      {missing.length > 0 && (
        <Alert variant="warning" title="Before you confirm, add:">
          <ul className="portal-missing">
            {missing.map((m) => (
              <li key={m.label}>
                <Link to={m.to}>{m.label}</Link>
              </li>
            ))}
          </ul>
        </Alert>
      )}
      {error && (
        <Alert variant="error" title="Booking not confirmed" onDismiss={() => setError(null)}>
          {error}
        </Alert>
      )}
      <Card padding="lg">
        <CardContent>
          <dl className="portal-review">
            {rows.map((r) => (
              <div key={r.term} className="portal-review__row">
                <dt>{r.term}</dt>
                <dd>{r.value}</dd>
                <dd className="portal-review__change">
                  <Link to={r.to} aria-label={`Change ${r.term.toLowerCase()}`}>
                    Change
                  </Link>
                </dd>
              </div>
            ))}
          </dl>
        </CardContent>
      </Card>
      <div className="portal-actions">
        <Button variant="ghost" onClick={() => navigate(`/book/info?${searchParams}`)}>
          Back
        </Button>
        <Button variant="accent" loading={loading} disabled={missing.length > 0} onClick={confirm}>
          Confirm visit
        </Button>
      </div>
    </PortalPage>
  );
}

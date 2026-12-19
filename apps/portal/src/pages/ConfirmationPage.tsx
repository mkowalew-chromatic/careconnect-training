import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { api, type Appointment } from '@careconnect/api-client';
import { Button, Card, CardContent } from '@careconnect/design-system';
import { PortalIcon } from '../components/PortalIcon';
import { visitPlace } from '../lib/visit';

const when = new Intl.DateTimeFormat('en-US', {
  weekday: 'long',
  month: 'long',
  day: 'numeric',
  hour: 'numeric',
  minute: '2-digit',
});

export function ConfirmationPage() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const appointmentId = params.get('appointmentId');
  const [appt, setAppt] = useState<Appointment | null>(null);

  useEffect(() => {
    if (!appointmentId) return;
    // The booking already succeeded; if the details fail to load the page still confirms it.
    api
      .getAppointment(appointmentId)
      .then(setAppt)
      .catch(() => setAppt(null));
  }, [appointmentId]);

  return (
    <div className="portal-confirmation cc-stack">
      <div>
        <div className="portal-confirmation__mark">
          <PortalIcon name="check" className="" />
        </div>
        <h1>Your visit is booked</h1>
        <p className="portal-muted">Complete your intake paperwork before your visit so check-in is quick.</p>
      </div>

      {appt && (
        <Card padding="lg">
          <CardContent>
            <dl className="portal-summary">
              <dt>When</dt>
              <dd>{when.format(new Date(appt.scheduledTime))}</dd>
              <dt>With</dt>
              <dd>{appt.provider}</dd>
              <dt>Where</dt>
              <dd>{visitPlace(appt)}</dd>
              <dt>Reason</dt>
              <dd>{appt.reasonForVisit}</dd>
            </dl>
          </CardContent>
        </Card>
      )}

      <div className="portal-actions portal-actions--center">
        <Button variant="secondary" onClick={() => navigate('/')}>
          Back to home
        </Button>
        <Button variant="secondary" onClick={() => navigate(appointmentId ? `/visits/${appointmentId}` : '/visits')}>
          View visit
        </Button>
        {appointmentId && (
          <Button variant="primary" onClick={() => navigate(`/visits/${appointmentId}/paperwork`)}>
            Complete paperwork
          </Button>
        )}
      </div>
    </div>
  );
}

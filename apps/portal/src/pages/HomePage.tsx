import { useEffect, useState } from 'react';
import { api } from '@careconnect/api-client';
import { AppointmentSummaryCard, type AppointmentSummary } from '../components/AppointmentSummaryCard';
import { useNavigate } from 'react-router-dom';
import { PortalIcon, type PortalIconName } from '../components/PortalIcon';

export function HomePage() {
  const navigate = useNavigate();

  const [nextVisit, setNextVisit] = useState<AppointmentSummary | null>(null);

  useEffect(() => {
    let current = true;
    api
      .getAppointments()
      .then((visits) => {
        if (!current) return;
        const now = Date.now();
        const next = visits
          .filter((visit) => visit.status === 'prebooked' && Date.parse(visit.scheduledTime) >= now)
          .sort((a, b) => Date.parse(a.scheduledTime) - Date.parse(b.scheduledTime))[0];
        if (!next || (next.serviceMode !== 'virtual' && next.serviceMode !== 'in-person')) return;
        const date = new Date(next.scheduledTime);
        setNextVisit({
          id: next.id,
          reason: next.reasonForVisit,
          provider: next.provider,
          serviceMode: next.serviceMode,
          location: next.serviceMode === 'virtual' ? 'Video visit' : next.location,
          dateTime: next.scheduledTime,
          dateLabel: date.toLocaleDateString('en-US', { dateStyle: 'full' }),
          timeLabel: date.toLocaleTimeString('en-US', { timeStyle: 'short' }),
        });
      })
      .catch(() => {
        // The optional summary must not block navigation to My Visits.
        if (current) setNextVisit(null);
      });
    return () => {
      current = false;
    };
  }, []);

  const cards: { icon: PortalIconName; title: string; desc: string; path: string }[] = [
    { icon: 'calendar', title: 'Book a visit', desc: 'Choose in-person or virtual care', path: '/book/service' },
    { icon: 'video', title: 'Virtual visit', desc: 'See a provider from home', path: '/book/service/virtual' },
    { icon: 'walkIn', title: 'Walk-in', desc: 'Register for urgent care', path: '/walk-in' },
    { icon: 'visits', title: 'My visits', desc: 'Upcoming and past appointments', path: '/visits' },
    { icon: 'pill', title: 'Medications', desc: 'View prescriptions and request refills', path: '/medications' },
    { icon: 'flask', title: 'Test results', desc: 'Lab and diagnostic results', path: '/results' },
    { icon: 'mail', title: 'Messages', desc: 'Secure messaging with your care team', path: '/messages' },
    { icon: 'card', title: 'Pay bills', desc: 'View balance and pay online', path: '/bills' },
    {
      icon: 'refill',
      title: 'Request a refill',
      desc: 'Submit a medication refill request',
      path: '/medications/refill',
    },
    { icon: 'family', title: 'My patients', desc: 'Manage family members on your account', path: '/my-patients' },
  ];

  return (
    <>
      <div className="portal-hero">
        <h1>Welcome to CareConnect</h1>
        <p>Book visits, view results, message your care team, manage medications, and pay bills — all in one place.</p>
      </div>

      {nextVisit && (
        <div className="portal-next-visit">
          <AppointmentSummaryCard
            appointment={nextVisit}
            onViewVisit={(id) => navigate(`/visits/${encodeURIComponent(id)}`)}
          />
        </div>
      )}
      <div className="portal-cards">
        {cards.map((c) => (
          <button key={c.path} type="button" className="portal-card-option" onClick={() => navigate(c.path)}>
            <PortalIcon name={c.icon} />
            <span className="portal-card-option__title">{c.title}</span>
            <p>{c.desc}</p>
          </button>
        ))}
      </div>
    </>
  );
}

import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { api, type Appointment } from '@careconnect/api-client';
import {
  Badge,
  Button,
  type DataGridColumn,
  EmptyState,
  PageContainer,
  PageLoading,
  appointmentStatusBadge,
  useToast,
} from '@careconnect/design-system';
import { TrackingBoardView } from '../components/clinical';
import { AddPatientDialog, useFilterOptions } from '../components/Dialogs';
import {
  dobWithAge,
  formatClock,
  formatDay,
  formatDuration,
  fullName,
  localDateKey,
  locationLabel,
  minutesSince,
  modeLabel,
  parseTime,
  providerLabel,
  statusLabel,
  appointmentMatchesSearch,
} from '../components/frontdesk/format';
import { WaitTime, useNow } from '../components/frontdesk/WaitTime';
import { LoadError, errorText } from '../components/frontdesk/LoadError';
import { UndoBar, type UndoNotice } from '../components/frontdesk/UndoBar';
import '../components/frontdesk/frontdesk.css';

const STATUS_TABS = [
  { id: 'all', label: 'All' },
  { id: 'in-office', label: 'In office' },
  { id: 'prebooked', label: 'Prebooked' },
  { id: 'completed', label: 'Completed' },
  { id: 'cancelled', label: 'Cancelled' },
] as const;

const STATUS_ORDER: Record<string, number> = { 'in-office': 0, prebooked: 1, completed: 2, cancelled: 3 };

/** Checked-in patients first, longest wait first; then the rest of the day by scheduled time. */
function boardOrder(a: Appointment, b: Appointment) {
  const byStatus = (STATUS_ORDER[a.status] ?? 9) - (STATUS_ORDER[b.status] ?? 9);
  if (byStatus) return byStatus;
  if (a.status === 'in-office') {
    const at = parseTime(a.checkInTime ?? a.scheduledTime)?.getTime() ?? 0;
    const bt = parseTime(b.checkInTime ?? b.scheduledTime)?.getTime() ?? 0;
    return at - bt;
  }
  return (parseTime(a.scheduledTime)?.getTime() ?? 0) - (parseTime(b.scheduledTime)?.getTime() ?? 0);
}

const dayOf = (appt: Appointment) => {
  const date = parseTime(appt.scheduledTime);
  return date ? localDateKey(date) : '';
};

export function TrackingBoardPage() {
  const navigate = useNavigate();
  const { push } = useToast();
  const [params, setParams] = useSearchParams();
  const now = useNow();
  const today = localDateKey(new Date(now));

  const dateParam = params.get('date');
  const date = dateParam === 'all' ? '' : (dateParam ?? today);
  const activeTab = params.get('status') ?? 'all';
  const setParam = (key: string, value: string | null) =>
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (value == null) next.delete(key);
        else next.set(key, value);
        return next;
      },
      { replace: true },
    );

  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [refreshedAt, setRefreshedAt] = useState<number | null>(null);
  const [search, setSearch] = useState('');
  const [location, setLocation] = useState('all');
  const [provider, setProvider] = useState('all');
  const [visitType, setVisitType] = useState('all');
  const [checkingIn, setCheckingIn] = useState<string[]>([]);
  const [undo, setUndo] = useState<UndoNotice | null>(null);
  const dismissUndo = useCallback(() => setUndo(null), []);
  const [showAddPatient, setShowAddPatient] = useState(false);
  const { locations, providers } = useFilterOptions();

  const load = useCallback(async (quiet = false) => {
    if (!quiet) setLoading(true);
    try {
      setAppointments(await api.getAppointments());
      setLoadError('');
      setRefreshedAt(Date.now());
    } catch (e) {
      setLoadError(errorText(e, 'The visit list could not be loaded.'));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
    // Keep the board current for a desk that leaves it open all day.
    const timer = window.setInterval(() => void load(true), 60_000);
    return () => window.clearInterval(timer);
  }, [load]);

  const visitTypeOptions = useMemo(() => {
    const types = [...new Set(appointments.map((a) => a.visitType).filter(Boolean))].sort();
    return [{ value: 'all', label: 'All visit types' }, ...types.map((t) => ({ value: t, label: t }))];
  }, [appointments]);

  const inScope = useMemo(
    () =>
      appointments.filter((a) => {
        if (date && dayOf(a) !== date) return false;
        if (location !== 'all' && a.location !== location) return false;
        if (provider !== 'all' && a.providerId !== provider) return false;
        if (visitType !== 'all' && a.visitType !== visitType) return false;
        return appointmentMatchesSearch(a, search);
      }),
    [appointments, date, location, provider, visitType, search],
  );

  const rows = useMemo(
    () => inScope.filter((a) => activeTab === 'all' || a.status === activeTab).sort(boardOrder),
    [inScope, activeTab],
  );

  const tabCounts = useMemo(() => {
    const counts: Record<string, number> = { all: inScope.length };
    for (const a of inScope) counts[a.status] = (counts[a.status] ?? 0) + 1;
    return counts;
  }, [inScope]);

  // Today at a glance, from every visit today: board filters never hide who is waiting.
  const todaySummary = useMemo(() => {
    const todays = appointments.filter((a) => dayOf(a) === today);
    const waiting = todays.filter((a) => a.status === 'in-office').sort(boardOrder);
    const prebooked = todays.filter((a) => a.status === 'prebooked');
    return { waiting, prebookedCount: prebooked.length };
  }, [appointments, today]);

  // The same patient the summary names: longest wait among everyone checked in today.
  const nextId = todaySummary.waiting[0]?.id;

  const checkIn = async (appt: Appointment) => {
    const name = fullName(appt.patient) || 'Patient';
    setCheckingIn((ids) => [...ids, appt.id]);
    try {
      const updated = await api.checkIn(appt.id);
      setAppointments((list) => list.map((a) => (a.id === updated.id ? updated : a)));
      setUndo({
        id: `${appt.id}-${Date.now()}`,
        message: `${name} checked in at ${formatClock(updated.checkInTime) || formatClock(new Date().toISOString())}.`,
        onUndo: async () => {
          const restored = await api.undoCheckIn(appt.id);
          setAppointments((list) => list.map((a) => (a.id === restored.id ? restored : a)));
          push(`Check-in undone. ${name} is prebooked again.`, 'info');
        },
      });
    } catch (e) {
      push(`${name} was not checked in. ${errorText(e, 'Try again.')}`, 'error');
    } finally {
      setCheckingIn((ids) => ids.filter((id) => id !== appt.id));
    }
  };

  const showDay = !date;
  const columns: DataGridColumn<Appointment>[] = [
    {
      id: 'patient',
      header: 'Patient',
      accessor: (a) => (
        <span className="cc-board__patient">
          <span className="cc-board__patient-name">
            {fullName(a.patient) || 'Unknown patient'}
            {a.id === nextId && <span className="cc-board__next">Next</span>}
          </span>
          <span className="cc-board__patient-meta">
            {a.patient?.mrn ? `${a.patient.mrn} · ` : ''}
            {a.patient?.dateOfBirth ? `DOB ${dobWithAge(a.patient.dateOfBirth)}` : ''}
          </span>
        </span>
      ),
      sortValue: (a) => `${a.patient?.lastName ?? ''} ${a.patient?.firstName ?? ''}`.toLowerCase(),
    },
    {
      id: 'scheduled',
      header: 'Scheduled',
      accessor: (a) => (
        <span className="cc-board__two-line">
          <span className="cc-board__num">{formatClock(a.scheduledTime)}</span>
          {showDay && <span className="cc-board__sub">{formatDay(a.scheduledTime, { year: 'numeric' })}</span>}
        </span>
      ),
      sortValue: (a) => parseTime(a.scheduledTime)?.toISOString() ?? '',
    },
    {
      id: 'arrived',
      header: 'Arrived · wait',
      accessor: (a) =>
        a.checkInTime && a.status !== 'prebooked' ? (
          <span className="cc-board__two-line">
            <span className="cc-board__num">{formatClock(a.checkInTime)}</span>
            {a.status === 'in-office' && <WaitTime since={a.checkInTime} now={now} />}
          </span>
        ) : (
          <span className="cc-board__sub">Not arrived</span>
        ),
      sortValue: (a) => (a.status === 'in-office' ? -(minutesSince(a.checkInTime, now) ?? 0) : 1),
    },
    {
      id: 'visit',
      header: 'Visit',
      accessor: (a) => (
        <span className="cc-board__two-line">
          <span>{a.reasonForVisit}</span>
          <span className="cc-board__sub">
            {a.visitType ? `${a.visitType} · ` : ''}
            {modeLabel(a.serviceMode)}
          </span>
        </span>
      ),
    },
    {
      id: 'provider',
      header: 'Provider · location',
      accessor: (a) => (
        <span className="cc-board__two-line">
          <span>{providerLabel(a.provider)}</span>
          <span className="cc-board__sub">{locationLabel(a)}</span>
        </span>
      ),
      sortValue: (a) => a.provider,
    },
    {
      id: 'status',
      header: 'Status',
      accessor: (a) => (
        <Badge variant={appointmentStatusBadge(a.status)} dot>
          {statusLabel(a.status)}
        </Badge>
      ),
      sortValue: (a) => STATUS_ORDER[a.status] ?? 9,
    },
    {
      id: 'action',
      header: 'Action',
      hideHeader: true,
      accessor: (a) => {
        if (a.status === 'prebooked')
          return (
            <Button size="sm" variant="secondary" loading={checkingIn.includes(a.id)} onClick={() => checkIn(a)}>
              Check in
            </Button>
          );
        if (a.status === 'in-office')
          return a.serviceMode === 'virtual' ? (
            <Button size="sm" variant="secondary" onClick={() => navigate(`/telemed/${a.id}/waiting`)}>
              Join video visit
            </Button>
          ) : (
            <Button size="sm" variant="secondary" onClick={() => navigate(`/encounter/${a.id}`)}>
              Start encounter
            </Button>
          );
        return null;
      },
    },
  ];

  const longest = todaySummary.waiting[0];
  const longestMinutes = longest ? minutesSince(longest.checkInTime ?? longest.scheduledTime, now) : null;
  const summary = (
    <div className="cc-board__summary" aria-live="polite">
      <p className="cc-board__summary-line">
        <span className="cc-board__summary-label">Today</span>
        {todaySummary.waiting.length === 0 ? (
          <span>No one is waiting.</span>
        ) : (
          <span>
            <strong>{todaySummary.waiting.length}</strong> waiting · next{' '}
            <Link to={`/visit/${longest.id}`}>{fullName(longest.patient)}</Link>, waiting{' '}
            {formatDuration(longestMinutes ?? 0)}
          </span>
        )}
        <span aria-hidden="true">·</span>
        <span>
          {todaySummary.prebookedCount === 0 ? (
            'No prebooked visits left today.'
          ) : (
            <>
              <strong>{todaySummary.prebookedCount}</strong> prebooked still to arrive
            </>
          )}
        </span>
      </p>
      {loadError && refreshedAt && (
        <p className="cc-board__stale" role="status">
          Couldn’t refresh. Showing the board as of {formatClock(new Date(refreshedAt).toISOString())}.{' '}
          <button type="button" className="cc-frontdesk__link-button" onClick={() => void load()}>
            Try again
          </button>
        </p>
      )}
    </div>
  );

  const dayName = date
    ? date === today
      ? 'today'
      : `on ${formatDay(`${date}T12:00:00`, { year: 'numeric' })}`
    : 'for any date';
  const filtersActive = search || location !== 'all' || provider !== 'all' || visitType !== 'all';
  const clearFilters = () => {
    setSearch('');
    setLocation('all');
    setProvider('all');
    setVisitType('all');
    setParam('status', null);
  };

  let status: ReactNode = null;
  if (loading && !refreshedAt) status = <PageLoading label="Loading visits…" />;
  else if (loadError && !refreshedAt)
    status = <LoadError title="Visits could not be loaded" message={loadError} onRetry={() => void load()} />;
  else if (rows.length === 0)
    status = (
      <EmptyState
        title={filtersActive || activeTab !== 'all' ? 'No visits match these filters' : `No visits ${dayName}`}
        description={
          filtersActive || activeTab !== 'all'
            ? 'Clear the filters to see every visit for this day.'
            : 'Register a walk-in, or choose another date.'
        }
        action={
          filtersActive || activeTab !== 'all' ? (
            <Button variant="secondary" onClick={clearFilters}>
              Clear filters
            </Button>
          ) : date ? (
            <Button variant="secondary" onClick={() => setParam('date', 'all')}>
              Show all dates
            </Button>
          ) : undefined
        }
      />
    );

  return (
    <PageContainer
      title="Tracking board"
      actions={
        <div className="cc-frontdesk__header-actions">
          <Button variant="secondary" onClick={() => setShowAddPatient(true)}>
            Add patient
          </Button>
          <Button variant="primary" onClick={() => navigate('/visits/add')}>
            New walk-in
          </Button>
        </div>
      }
    >
      <TrackingBoardView
        summary={summary}
        filters={{
          date,
          onDateChange: (value) => setParam('date', value === today ? null : value || 'all'),
          today,
          location,
          onLocationChange: setLocation,
          locationOptions: locations,
          provider,
          onProviderChange: setProvider,
          providerOptions: providers,
          visitType,
          onVisitTypeChange: setVisitType,
          visitTypeOptions,
          search,
          onSearchChange: setSearch,
          activeTab,
          onTabChange: (tab) => setParam('status', tab === 'all' ? null : tab),
          statusTabs: STATUS_TABS.map((t) => ({ ...t, count: tabCounts[t.id] ?? 0 })),
          note: 'In-office patients first, longest wait first; then by scheduled time.',
        }}
        gridColumns={columns}
        gridRows={rows}
        getRowHref={(a) => `/visit/${a.id}`}
        renderRowLink={({ href, ...props }) => <Link to={href} {...props} />}
        status={status}
      />
      <UndoBar notice={undo} onDone={dismissUndo} />
      <AddPatientDialog
        open={showAddPatient}
        onClose={() => setShowAddPatient(false)}
        onCreated={(id) => navigate(`/patient/${id}`)}
      />
    </PageContainer>
  );
}

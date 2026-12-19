import { Link, Navigate, Outlet, matchPath, useLocation, useNavigate } from 'react-router-dom';
import { useEffect, useMemo, useState } from 'react';
import {
  CareConnectLogo,
  CommandPalette,
  Navbar,
  type CommandItem,
  type NavItem,
  type NavbarLinkProps,
} from '@careconnect/design-system';
import { useAuth } from '../context/AuthContext';
import { useHasRole } from '../components/RequireRole';
import { BILLING_VIEW_ROLES } from '../pages/billing/permissions';
import { ADMIN_ROLES, CLINICAL_ROLES, homePathFor } from '../shell/roles';
import { RouteErrorBoundary } from '../shell/RouteErrorBoundary';
import { UserMenu } from '../shell/UserMenu';
import { rememberPatient, usePatientCommands } from '../shell/usePatientCommands';

interface ShellNavItem extends NavItem {
  href: string;
  /** Route prefixes that mark this item as the current section. */
  match: string[];
  roles?: 'admin' | 'billing' | 'clinical';
}

const NAV_ITEMS: ShellNavItem[] = [
  {
    id: 'tracking-board',
    label: 'Tracking board',
    href: '/visits',
    match: ['/visits', '/visit/', '/encounter/', '/telemed/'],
    roles: 'clinical',
  },
  { id: 'patients', roles: 'clinical', label: 'Patients', href: '/patients', match: ['/patients', '/patient/'] },
  { id: 'tasks', roles: 'clinical', label: 'Tasks', href: '/tasks', match: ['/tasks'] },
  { id: 'fax', roles: 'clinical', label: 'Fax', href: '/fax', match: ['/fax'] },
  { id: 'labs-inbox', roles: 'clinical', label: 'Lab inbox', href: '/labs-inbox', match: ['/labs', '/radiology'] },
  { id: 'billing', label: 'Billing', href: '/billing/claims', match: ['/billing'], roles: 'billing' },
  { id: 'reports', label: 'Reports', href: '/reports', match: ['/reports'] },
  { id: 'admin', label: 'Admin', href: '/admin', match: ['/admin'], roles: 'admin' },
];

const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform);
const SHORTCUT = isMac ? '⌘K' : 'Ctrl+K';

function renderRouterLink({ href, ...props }: NavbarLinkProps) {
  return <Link to={href} {...props} />;
}

export function AppLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();
  const [paletteOpen, setPaletteOpen] = useState(false);
  const canViewBilling = useHasRole(BILLING_VIEW_ROLES);
  const canAdmin = useHasRole(ADMIN_ROLES);
  const isClinical = useHasRole(CLINICAL_ROLES);
  // Billing-only users cannot read patients or visits, so they get no patient search.
  const patientSearch = usePatientCommands(paletteOpen && isClinical);

  const visibleNavItems = useMemo(
    () =>
      NAV_ITEMS.filter((item) => {
        if (item.roles === 'billing') return canViewBilling;
        if (item.roles === 'admin') return canAdmin;
        if (item.roles === 'clinical') return isClinical;
        return true;
      }),
    [canViewBilling, canAdmin, isClinical],
  );

  // A clinical page opened by a non-clinical role (an old link, a bookmark) goes to that role's start page.
  const clinicalOnly = NAV_ITEMS.filter((item) => item.roles === 'clinical').flatMap((item) => item.match);
  const blocked = !isClinical && clinicalOnly.some((prefix) => location.pathname.startsWith(prefix));

  const activeNav =
    visibleNavItems.find((item) => item.match.some((prefix) => location.pathname.startsWith(prefix)))?.id ?? '';

  // Remember charts opened from anywhere, so the palette can offer them as recent patients.
  useEffect(() => {
    const match = matchPath('/patient/:id/*', location.pathname) ?? matchPath('/patient/:id', location.pathname);
    if (match?.params.id) rememberPatient(match.params.id);
  }, [location.pathname]);

  const { query: paletteQuery, results: patientResults, isRecent, describe } = patientSearch;
  const commandItems: CommandItem[] = useMemo(() => {
    const q = paletteQuery.trim().toLowerCase();
    const patients: CommandItem[] = patientResults.map((p) => ({
      id: `patient-${p.id}`,
      group: isRecent ? 'Recent patients' : 'Patients',
      label: `${p.lastName}, ${p.firstName}`,
      description: describe(p),
      onSelect: () => {
        rememberPatient(p.id);
        navigate(`/patient/${p.id}`);
      },
    }));
    const actions: CommandItem[] = !isClinical
      ? []
      : [
          {
            id: 'new-walk-in',
            label: 'New walk-in',
            group: 'Actions',
            keywords: 'add visit check in',
            onSelect: () => navigate('/visits/add'),
          },
        ];
    const pages: CommandItem[] = visibleNavItems.map((item) => ({
      id: `go-${item.id}`,
      label: item.label,
      group: 'Go to',
      keywords: item.id === 'admin' ? 'administration settings employees' : undefined,
      onSelect: () => navigate(item.href),
    }));
    const commands = [...actions, ...pages].filter(
      (item) => !q || item.label.toLowerCase().includes(q) || item.keywords?.includes(q),
    );
    return [...patients, ...commands];
  }, [paletteQuery, patientResults, isRecent, describe, visibleNavItems, navigate, isClinical]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const emptyMessage = patientSearch.error
    ? 'Patients could not be loaded. Check the connection and try again.'
    : patientSearch.query.trim()
      ? 'No patient or page matches. Search by name, date of birth, MRN or phone.'
      : 'Type a patient name, date of birth, MRN or phone number.';

  return (
    <div className="ehr-shell">
      <a className="ehr-skip-link" href="#main-content">
        Skip to main content
      </a>
      <Navbar
        logo={<CareConnectLogo />}
        domain={import.meta.env.DEV ? 'se-tools.net' : undefined}
        items={visibleNavItems}
        activeItem={activeNav}
        renderLink={renderRouterLink}
        navLabel="Main navigation"
        userMenu={
          <div className="ehr-header-actions">
            <button
              type="button"
              className="ehr-search-button"
              aria-label={`Search patients and pages (${SHORTCUT})`}
              aria-keyshortcuts={isMac ? 'Meta+K' : 'Control+K'}
              onClick={() => setPaletteOpen(true)}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
                <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
                <path d="M20 20l-3.5-3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <span className="ehr-search-button__label">Search</span>
              <kbd className="ehr-search-button__kbd" aria-hidden>
                {SHORTCUT}
              </kbd>
            </button>
            <UserMenu user={user} onSignOut={logout} />
          </div>
        }
      />
      <div id="main-content" className="ehr-main" tabIndex={-1}>
        <RouteErrorBoundary resetKey={location.pathname}>
          {blocked ? <Navigate to={homePathFor(user?.role)} replace /> : <Outlet />}
        </RouteErrorBoundary>
      </div>
      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        items={commandItems}
        label="Search patients and pages"
        placeholder="Search patients by name, DOB, MRN or phone…"
        onQueryChange={patientSearch.setQuery}
        shouldFilter={false}
        loading={patientSearch.loading}
        emptyMessage={emptyMessage}
        footer={
          <span>
            <kbd>↑</kbd> <kbd>↓</kbd> to move · <kbd>Enter</kbd> to open · <kbd>Esc</kbd> to close
          </span>
        }
      />
    </div>
  );
}

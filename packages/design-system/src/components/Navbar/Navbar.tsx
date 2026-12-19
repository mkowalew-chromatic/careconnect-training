import clsx from 'clsx';
import { useEffect, useId, useRef, useState, type MouseEvent, type ReactNode } from 'react';
import './Navbar.css';

export interface NavItem {
  id: string;
  label: string;
  /** Destination URL. Items with an `href` render as real links (open in new tab, copy link). */
  href?: string;
}

export interface NavbarLinkProps {
  href: string;
  className: string;
  'aria-current'?: 'page';
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void;
  children: ReactNode;
}

export interface NavbarProps {
  logo: ReactNode;
  items: NavItem[];
  activeItem: string;
  /** Called when an item is chosen. For items with `href` it runs on plain left-clicks only. */
  onNavigate?: (id: string) => void;
  /**
   * Render item links with the app router, e.g. `({ href, ...p }) => <Link to={href} {...p} />`.
   * Defaults to `<a href>`, which hands plain left-clicks to `onNavigate` when it is set.
   */
  renderLink?: (props: NavbarLinkProps) => ReactNode;
  userMenu?: ReactNode;
  domain?: string;
  /** Accessible name of the navigation landmark. Must be unique on the page. */
  navLabel?: string;
  /** Visible label of the menu button shown on narrow screens. */
  menuLabel?: string;
}

function isPlainLeftClick(event: MouseEvent) {
  return event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
}

export function Navbar({
  logo,
  items,
  activeItem,
  onNavigate,
  renderLink,
  userMenu,
  domain,
  navLabel = 'Main navigation',
  menuLabel = 'Menu',
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuId = useId();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setMenuOpen(false);
  }, [activeItem]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    const onPointer = (event: PointerEvent) => {
      const target = event.target as Node;
      if (!navRef.current?.contains(target) && !menuButtonRef.current?.contains(target)) setMenuOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [menuOpen]);

  const renderItem = (item: NavItem) => {
    const active = activeItem === item.id;
    const className = clsx('cc-navbar__link', active && 'cc-navbar__link--active');
    if (item.href) {
      const linkProps: NavbarLinkProps = {
        href: item.href,
        className,
        'aria-current': active ? 'page' : undefined,
        onClick: (event) => {
          setMenuOpen(false);
          if (!renderLink && onNavigate && isPlainLeftClick(event)) {
            event.preventDefault();
            onNavigate(item.id);
          }
        },
        children: item.label,
      };
      return (
        <li key={item.id}>
          {renderLink ? (
            renderLink(linkProps)
          ) : (
            <a
              href={linkProps.href}
              className={className}
              aria-current={linkProps['aria-current']}
              onClick={linkProps.onClick}
            >
              {item.label}
            </a>
          )}
        </li>
      );
    }
    return (
      <li key={item.id}>
        <button
          type="button"
          className={className}
          aria-current={active ? 'page' : undefined}
          onClick={() => {
            setMenuOpen(false);
            onNavigate?.(item.id);
          }}
        >
          {item.label}
        </button>
      </li>
    );
  };

  return (
    <header className="cc-navbar">
      <div className="cc-navbar__inner">
        <div className="cc-navbar__brand">
          {logo}
          {domain && <span className="cc-navbar__domain">{domain}</span>}
        </div>
        <button
          ref={menuButtonRef}
          type="button"
          className="cc-navbar__menu-button"
          aria-expanded={menuOpen}
          aria-controls={menuId}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
            {menuOpen ? (
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            )}
          </svg>
          <span>{menuLabel}</span>
        </button>
        <nav
          ref={navRef}
          id={menuId}
          className={clsx('cc-navbar__nav', menuOpen && 'cc-navbar__nav--open')}
          aria-label={navLabel}
        >
          <ul className="cc-navbar__list">{items.map(renderItem)}</ul>
        </nav>
        <div className="cc-navbar__actions">{userMenu}</div>
      </div>
    </header>
  );
}

export function CareConnectLogo({ size = 'md' }: { size?: 'sm' | 'md' }) {
  return (
    <div className={clsx('cc-logo', `cc-logo--${size}`)}>
      <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
        <rect width="32" height="32" rx="8" fill="currentColor" />
        <path
          d="M16 8C12.5 8 10 10.5 10 14v2c0 3.5 2.5 6 6 6s6-2.5 6-6v-2c0-3.5-2.5-6-6-6z"
          fill="white"
          opacity="0.9"
        />
        <path d="M16 22v4M13 24h6" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="16" cy="14" r="2" fill="white" />
      </svg>
      <span className="cc-logo__text">CareConnect</span>
    </div>
  );
}

export function PageContainer({
  children,
  title,
  actions,
  as: Tag = 'main',
}: {
  children: ReactNode;
  title?: string;
  actions?: ReactNode;
  /** Render as `div` when the app layout already provides the page's `<main>` landmark. */
  as?: 'main' | 'div';
}) {
  return (
    <Tag className="cc-page">
      {(title || actions) && (
        <div className="cc-page__header">
          {title && <h1 className="cc-page__title">{title}</h1>}
          {actions && <div className="cc-page__actions">{actions}</div>}
        </div>
      )}
      <div className="cc-page__content">{children}</div>
    </Tag>
  );
}

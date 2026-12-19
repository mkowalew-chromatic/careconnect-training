import clsx from 'clsx';
import { useMemo, useState, type KeyboardEvent, type MouseEvent, type ReactNode } from 'react';
import { Input } from '../Input';
import { useHorizontalOverflow } from '../../utils/focus';
import './DataGrid.css';

export interface DataGridColumn<T> {
  id: string;
  header: string;
  /** Keep `header` for screen readers but hide it visually, e.g. for an actions column. */
  hideHeader?: boolean;
  accessor: (row: T) => ReactNode;
  sortValue?: (row: T) => string | number;
  width?: string;
}

export interface DataGridRowLinkProps {
  href: string;
  className: string;
  children: ReactNode;
}

export interface DataGridProps<T> {
  columns: DataGridColumn<T>[];
  rows: T[];
  rowKey: (row: T) => string;
  searchPlaceholder?: string;
  /** Accessible name of the search field. Defaults to the placeholder without its ellipsis. */
  searchLabel?: string;
  searchFilter?: (row: T, query: string) => boolean;
  emptyMessage?: string;
  /** Mouse and keyboard (Enter) activation of a whole row. Prefer `getRowHref` when the row opens a page. */
  onRowClick?: (row: T) => void;
  /** URL a row opens. The primary cell renders it as a real link, so it can be focused, middle-clicked and copied. */
  getRowHref?: (row: T) => string;
  /** Column whose cell holds the row link. Defaults to the first column. */
  primaryColumn?: string;
  /** Render the row link with the app router, e.g. `({ href, ...p }) => <Link to={href} {...p} />`. Defaults to `<a>`. */
  renderRowLink?: (props: DataGridRowLinkProps) => ReactNode;
  /** Accessible name for the table. Defaults to "Table results". */
  label?: string;
  /** Noun used in the result count, e.g. `['patient', 'patients']`. */
  countLabel?: [singular: string, plural: string];
}

const INTERACTIVE = 'a, button, input, select, textarea, label, [role="button"], [role="link"], [tabindex]';

export function DataGrid<T>({
  columns,
  rows,
  rowKey,
  searchPlaceholder = 'Search…',
  searchLabel,
  searchFilter,
  emptyMessage = 'No rows match your filters.',
  onRowClick,
  getRowHref,
  primaryColumn,
  renderRowLink,
  label = 'Table results',
  countLabel = ['row', 'rows'],
}: DataGridProps<T>) {
  const [query, setQuery] = useState('');
  const [sortCol, setSortCol] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');
  const [scrollRef, overflowing] = useHorizontalOverflow<HTMLDivElement>();
  const linkColumn = primaryColumn ?? columns[0]?.id;

  const filtered = useMemo(() => {
    let result = rows;
    if (query && searchFilter) {
      result = result.filter((row) => searchFilter(row, query.toLowerCase()));
    }
    if (sortCol) {
      const col = columns.find((c) => c.id === sortCol);
      if (col?.sortValue) {
        result = [...result].sort((a, b) => {
          const av = col.sortValue!(a);
          const bv = col.sortValue!(b);
          const cmp = av < bv ? -1 : av > bv ? 1 : 0;
          return sortDir === 'asc' ? cmp : -cmp;
        });
      }
    }
    return result;
  }, [rows, query, searchFilter, sortCol, sortDir, columns]);

  const toggleSort = (colId: string) => {
    if (sortCol === colId) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortCol(colId);
      setSortDir('asc');
    }
  };

  const fromInteractive = (event: MouseEvent | KeyboardEvent) => {
    const target = event.target as HTMLElement;
    const row = event.currentTarget as HTMLElement;
    const hit = target.closest(INTERACTIVE);
    return Boolean(hit && hit !== row && row.contains(hit));
  };

  const activateRow = (row: T, event: MouseEvent<HTMLTableRowElement>) => {
    if (fromInteractive(event)) return;
    if (window.getSelection()?.toString()) return;
    if (onRowClick) {
      onRowClick(row);
      return;
    }
    if (getRowHref) {
      const link = event.currentTarget.querySelector<HTMLAnchorElement>('a.cc-data-grid__row-link');
      link?.click();
    }
  };

  const onRowKeyDown = (row: T, event: KeyboardEvent<HTMLTableRowElement>) => {
    if (event.key !== 'Enter' || fromInteractive(event) || !onRowClick) return;
    event.preventDefault();
    onRowClick(row);
  };

  const renderLink = (href: string, children: ReactNode) => {
    const className = 'cc-data-grid__row-link';
    if (renderRowLink) return renderRowLink({ href, className, children });
    return (
      <a href={href} className={className}>
        {children}
      </a>
    );
  };

  const clickable = Boolean(onRowClick || getRowHref);
  // Rows only take focus when they have no link of their own to focus.
  const rowFocusable = Boolean(onRowClick && !getRowHref);
  const searchName = searchLabel ?? (searchPlaceholder.replace(/…|\.\.\.$/, '').trim() || 'Search');

  return (
    <div className="cc-data-grid">
      {searchFilter && (
        <div className="cc-data-grid__toolbar">
          <Input
            type="search"
            aria-label={searchName}
            placeholder={searchPlaceholder}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            fullWidth
          />
          <span className="cc-data-grid__count" role="status">
            {filtered.length} {filtered.length === 1 ? countLabel[0] : countLabel[1]}
          </span>
        </div>
      )}
      <div
        ref={scrollRef}
        className="cc-data-grid__scroll"
        {...(overflowing ? { tabIndex: 0, role: 'region', 'aria-label': `${label} (scrolls horizontally)` } : {})}
      >
        <table className="cc-data-grid__table" aria-label={label}>
          <thead>
            <tr>
              {columns.map((col) => {
                const sortable = Boolean(col.sortValue);
                const active = sortCol === col.id;
                const headerText = col.hideHeader ? (
                  <span className="cc-visually-hidden">{col.header}</span>
                ) : (
                  col.header
                );
                return (
                  <th
                    key={col.id}
                    scope="col"
                    style={{ width: col.width }}
                    className={clsx(
                      'cc-data-grid__header',
                      sortable && 'cc-data-grid__header--sortable',
                      active && 'cc-data-grid__header--active',
                    )}
                    aria-sort={active ? (sortDir === 'asc' ? 'ascending' : 'descending') : undefined}
                  >
                    {sortable ? (
                      <button type="button" className="cc-data-grid__sort" onClick={() => toggleSort(col.id)}>
                        {headerText}
                        <span className="cc-data-grid__sort-icon" aria-hidden>
                          {active ? (sortDir === 'asc' ? '↑' : '↓') : '↕'}
                        </span>
                      </button>
                    ) : (
                      headerText
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {filtered.map((row) => {
              const href = getRowHref?.(row);
              return (
                <tr
                  key={rowKey(row)}
                  className={clsx('cc-data-grid__row', clickable && 'cc-data-grid__row--clickable')}
                  onClick={clickable ? (e) => activateRow(row, e) : undefined}
                  onKeyDown={rowFocusable ? (e) => onRowKeyDown(row, e) : undefined}
                  tabIndex={rowFocusable ? 0 : undefined}
                >
                  {columns.map((col) => (
                    <td key={col.id} className="cc-data-grid__cell">
                      {href && col.id === linkColumn ? renderLink(href, col.accessor(row)) : col.accessor(row)}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
        {filtered.length === 0 && <p className="cc-data-grid__empty">{emptyMessage}</p>}
      </div>
    </div>
  );
}

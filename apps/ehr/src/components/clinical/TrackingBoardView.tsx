import type { ReactNode } from 'react';
import { AppointmentsFilterBar, type AppointmentsFilterBarProps } from '../AppointmentsFilterBar';
import { DataGrid, type DataGridColumn, type DataGridRowLinkProps } from '@careconnect/design-system';

export interface TrackingBoardViewProps<T extends { id: string }> {
  filters: AppointmentsFilterBarProps;
  /** One compact line above the filters, e.g. who is waiting longest. */
  summary?: ReactNode;
  gridColumns: DataGridColumn<T>[];
  gridRows: T[];
  /** Each row opens this URL; the patient cell renders it as a real link. */
  getRowHref?: (row: T) => string;
  renderRowLink?: (props: DataGridRowLinkProps) => ReactNode;
  emptyMessage?: string;
  /** Replaces the grid, e.g. for a load error or an empty day. */
  status?: ReactNode;
  footer?: ReactNode;
}

/** Front-desk board: summary, filters that apply as they change, and one list of visits. */
export function TrackingBoardView<T extends { id: string }>({
  filters,
  summary,
  gridColumns,
  gridRows,
  getRowHref,
  renderRowLink,
  emptyMessage,
  status,
  footer,
}: TrackingBoardViewProps<T>) {
  return (
    <div className="cc-stack">
      {summary}
      <AppointmentsFilterBar {...filters} />
      {status ?? (
        <DataGrid
          label="Visits"
          columns={gridColumns}
          rows={gridRows}
          rowKey={(r) => r.id}
          getRowHref={getRowHref}
          renderRowLink={renderRowLink}
          emptyMessage={emptyMessage}
        />
      )}
      {footer}
    </div>
  );
}

import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { AppointmentsFilterBarDemo } from '../AppointmentsFilterBar';
import { Badge } from '@careconnect/design-system';
import { Button } from '@careconnect/design-system';
import { sampleAppointments } from '../AppointmentRow';
import { TrackingBoardView } from './TrackingBoardView';

const meta: Meta = { title: 'Clinical/Tracking Board', parameters: { layout: 'padded' } };
export default meta;
type Story = StoryObj;

const noop = () => {};

export const FullBoard: Story = {
  render: function Render() {
    const [tab, setTab] = useState('all');
    const rows = sampleAppointments.filter((a) => tab === 'all' || a.status === tab);
    return (
      <TrackingBoardView
        summary={<p>2 waiting · longest 24 min</p>}
        filters={{
          date: '2026-08-18',
          onDateChange: noop,
          today: '2026-08-18',
          location: 'all',
          onLocationChange: noop,
          locationOptions: [{ value: 'all', label: 'All locations' }],
          provider: 'all',
          onProviderChange: noop,
          providerOptions: [{ value: 'all', label: 'All providers' }],
          visitType: 'all',
          onVisitTypeChange: noop,
          visitTypeOptions: [{ value: 'all', label: 'All visit types' }],
          search: '',
          onSearchChange: noop,
          activeTab: tab,
          onTabChange: setTab,
          statusTabs: [
            { id: 'all', label: 'All', count: sampleAppointments.length },
            {
              id: 'in-office',
              label: 'In office',
              count: sampleAppointments.filter((a) => a.status === 'in-office').length,
            },
            {
              id: 'prebooked',
              label: 'Prebooked',
              count: sampleAppointments.filter((a) => a.status === 'prebooked').length,
            },
          ],
        }}
        gridColumns={[
          { id: 'patient', header: 'Patient', accessor: (r) => r.patientName, sortValue: (r) => r.patientName },
          { id: 'time', header: 'Time', accessor: (r) => r.time },
          {
            id: 'status',
            header: 'Status',
            accessor: (r) => (
              <Badge variant={r.status} dot>
                {r.status}
              </Badge>
            ),
          },
          {
            id: 'actions',
            header: 'Action',
            accessor: () => (
              <Button size="sm" variant="secondary">
                Open
              </Button>
            ),
          },
        ]}
        gridRows={rows}
      />
    );
  },
};

export const FilterBarOnly: Story = {
  render: () => <AppointmentsFilterBarDemo />,
};

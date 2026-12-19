import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { expect } from 'storybook/test';
import { Avatar } from '../Avatar';
import { CareConnectLogo, Navbar } from './Navbar';

const meta: Meta<typeof Navbar> = {
  title: 'Layout/Navbar',
  component: Navbar,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof Navbar>;

export const EHRNavigation: Story = {
  render: function Render() {
    const [active, setActive] = useState('tracking-board');
    return (
      <Navbar
        logo={<CareConnectLogo />}
        domain="se-tools.net"
        items={[
          { id: 'tracking-board', label: 'Tracking Board' },
          { id: 'patients', label: 'Patients' },
          { id: 'admin', label: 'Admin' },
          { id: 'tasks', label: 'Tasks' },
          { id: 'reports', label: 'Reports' },
        ]}
        activeItem={active}
        onNavigate={setActive}
        userMenu={<Avatar name="Dr. Sarah Chen" size="sm" />}
      />
    );
  },
};

export const Hover: Story = {
  render: () => (
    <Navbar
      logo={<CareConnectLogo />}
      domain="se-tools.net"
      items={[
        { id: 'tracking-board', label: 'Tracking Board' },
        { id: 'patients', label: 'Patients' },
        { id: 'admin', label: 'Admin' },
      ]}
      activeItem="tracking-board"
      onNavigate={() => {}}
      userMenu={<Avatar name="Dr. Sarah Chen" size="sm" />}
    />
  ),
  parameters: { pseudo: { hover: '.cc-navbar__link' } },
};

export const Active: Story = {
  render: () => (
    <Navbar
      logo={<CareConnectLogo />}
      domain="se-tools.net"
      items={[
        { id: 'tracking-board', label: 'Tracking Board' },
        { id: 'patients', label: 'Patients' },
        { id: 'admin', label: 'Admin' },
      ]}
      activeItem="patients"
      onNavigate={() => {}}
      userMenu={<Avatar name="Dr. Sarah Chen" size="sm" />}
    />
  ),
};

const linkItems = [
  { id: 'tracking-board', label: 'Tracking board', href: '#visits' },
  { id: 'patients', label: 'Patients', href: '#patients' },
  { id: 'tasks', label: 'Tasks', href: '#tasks' },
  { id: 'reports', label: 'Reports', href: '#reports' },
];

// Items with href render as links; the current one carries aria-current="page".
export const Links: Story = {
  render: () => (
    <Navbar
      logo={<CareConnectLogo />}
      items={linkItems}
      activeItem="patients"
      userMenu={<Avatar name="Dr. Sarah Chen" size="sm" />}
    />
  ),
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('link', { name: 'Patients' })).toHaveAttribute('aria-current', 'page');
    await expect(canvas.getByRole('link', { name: 'Tasks' })).toHaveAttribute('href', '#tasks');
  },
};

// Narrow screens (768 px and below): the links move behind a menu button. Open it from the canvas.
export const NarrowMenu: Story = {
  ...Links,
  play: undefined,
  globals: { viewport: { value: 'mobile', isRotated: false } },
};

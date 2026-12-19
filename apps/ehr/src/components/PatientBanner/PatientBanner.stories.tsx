import type { Meta, StoryObj } from '@storybook/react-vite';
import { PatientBanner } from './PatientBanner';
import { Button } from '@careconnect/design-system';

const meta: Meta<typeof PatientBanner> = {
  title: 'Clinical/PatientBanner',
  component: PatientBanner,
  tags: ['autodocs'],
};
export default meta;
type Story = StoryObj<typeof PatientBanner>;

export const ActiveEncounter: Story = {
  args: {
    name: 'Alice Smith',
    mrn: 'MRN-10482',
    dob: '03/14/1985',
    age: 41,
    sex: 'Female',
    status: 'in-office',
    alerts: ['Penicillin allergy', 'Fall risk'],
    actions: (
      <>
        <Button variant="secondary" size="sm">
          Message
        </Button>
        <Button size="sm">Open encounter</Button>
      </>
    ),
  },
};

export const WithAllergyBand: Story = {
  args: {
    ...ActiveEncounter.args,
    headingLevel: 'h1',
    alerts: [],
    statusLabel: 'Note in progress',
    details: <span>Visit reason: sore throat and fever for 3 days</span>,
    allergies: {
      status: 'recorded',
      entries: [
        { substance: 'Penicillin', reaction: 'Hives', severity: 'severe' },
        { substance: 'Latex', severity: 'mild' },
      ],
    },
  },
};

export const NoKnownDrugAllergies: Story = {
  args: { ...ActiveEncounter.args, alerts: [], allergies: { status: 'nkda', entries: [] } },
};

export const AllergiesNotRecorded: Story = {
  args: { ...ActiveEncounter.args, alerts: [], allergies: { status: 'unrecorded', entries: [] } },
};

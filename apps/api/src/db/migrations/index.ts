import type { Migration } from '../migrator.js';
import { migration0001ParitySchema } from './0001-parity-schema.js';
import { migration0002UsersPatientIdColumn } from './0002-users-patient-id-column.js';
import { migration0003PatientsMrn } from './0003-patients-mrn.js';
import { migration0004BillingLabsWorkflow } from './0004-billing-labs-workflow.js';

export const MIGRATIONS: Migration[] = [
  migration0001ParitySchema,
  migration0002UsersPatientIdColumn,
  migration0003PatientsMrn,
  migration0004BillingLabsWorkflow,
];

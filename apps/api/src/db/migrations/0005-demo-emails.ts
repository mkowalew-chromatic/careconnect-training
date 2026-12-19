import type { Migration } from '../migrator.js';
import { execute } from '../helpers.js';

export const migration0005DemoEmails: Migration = {
  name: '0005-demo-emails',
  up: () => {
    const accounts = ['admin', 'dr.chen', 'dr.torres', 'staff', 'billing', 'manager', 'alice.smith', 'bob.johnson'];
    for (const account of accounts) {
      const previous = `${account}@se-tools.net`;
      const email = `${account}@example.com`;
      // Only update an unchanged contact address on the linked chart.
      execute(
        'UPDATE patients SET email = ? WHERE email = ? AND id IN (SELECT patient_id FROM users WHERE email = ?)',
        email,
        previous,
        previous,
      );
      execute('UPDATE users SET email = ? WHERE email = ?', email, previous);
    }
  },
};

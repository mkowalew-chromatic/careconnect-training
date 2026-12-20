# CareConnect training

Use CareConnect to practice Storybook and set up Chromatic yourself. The stories run locally with sample data. You can start without the clinic API or a Chromatic account.

## Meet the customer

CareConnect is a fictional outpatient software company. Staff schedule a visit in the EHR. Patients check their next visit in the web portal or Expo app. Each learner runs an independent copy of the clinic with synthetic data.

```mermaid
flowchart TD
  T[Shared design tokens] --> W[Web design system]
  T --> N[Native design system]
  W --> E[Staff EHR]
  W --> P[Patient portal]
  N --> M[Expo patient app]
  E & P & M --> C[Shared API client]
  C --> A[Clinic API]
  A --> D[(Local SQLite database)]
```

Try a change to the web Button. Compare the staff appointment row with the portal appointment summary. The native Button has its own implementation, so a web CSS change should leave it alone. A shared token change calls for a separate native check. See [how a change ships](docs/sdlc.md), [who reviews the change](docs/engineering.md) and [how to check it](docs/quality.md).

## Explore Storybook

All four explorers use Storybook 11. Run one command per terminal.

| Owner             | Command                    | Open                                        |
| ----------------- | -------------------------- | ------------------------------------------- |
| Web design system | `npm run storybook`        | [Shared components](http://127.0.0.1:6006)  |
| EHR               | `npm run storybook:ehr`    | [Clinical workflows](http://127.0.0.1:6007) |
| Patient portal    | `npm run storybook:portal` | [Visit planning](http://127.0.0.1:6008)     |
| Mobile            | `npm run storybook:mobile` | Expo on iOS or Android                      |

With Node.js 24 installed, run these commands from the root of `careconnect-training`.

```sh
npm ci
npm run storybook
```

Open [Button → Primary](http://127.0.0.1:6006/?path=/story/components-button--primary). Change the variant in Controls, then switch themes in the toolbar. To save a new example, duplicate the `Primary` export in [Button.stories.tsx](packages/design-system/src/components/Button/Button.stories.tsx), give it a unique name and change its args. Run `npm run build-storybook` to build all three web sites in each workspace’s `storybook-static/` directory.

For native components and portal screens, start the Expo Storybook from the root.

```sh
npm run storybook:mobile
```

Press `i` for the iOS simulator or `a` for the Android emulator. Stop Expo before switching back to the patient app.

## Practice connecting Chromatic

Each trainee connects their own training project. The starter has no Chromatic configuration or upload workflow. Keep the project token out of Git. Once you have published a baseline, change a button style on a branch and review the visual difference in your own project.

## Run the clinic

After installing dependencies, run `npm run dev` to see the components in the staff and patient apps. When the terminal prints "CareConnect is ready" with the addresses below, the apps are up; the command keeps running until you stop it with Ctrl+C. Each teammate has a separate local SQLite database.

| Open                                    | Training account          |
| --------------------------------------- | ------------------------- |
| [Staff EHR](http://localhost:4000)      | `admin@example.com`       |
| [Patient portal](http://localhost:4001) | `alice.smith@example.com` |

Both sign-in forms open with the training account already filled in, so select **Sign in**. The
password field stays masked and cannot be revealed. The seeded accounts use the demo password
`CareConnect1!` if you type it yourself. Set `DEMO_SIGN_IN=off` for the API to require it. The API starts at
`http://127.0.0.1:5500` and seeds `apps/api/data/careconnect.db` on its first run.
Use the same checkout next time to continue the session. Restarting the API signs everyone out. Use synthetic data only.

## Open the Expo app

Keep `npm run dev` running and start Expo from a second terminal.

```sh
npm run ios --workspace=@careconnect/portal-mobile
# or
npm run android --workspace=@careconnect/portal-mobile
```

Sign in as `alice.smith@example.com`. The simulator uses the same local
database as the web apps. See [Expo setup](apps/portal-mobile/README.md) for
simulator prerequisites, phones, and custom API ports.

## Try these workflows

- Book a visit as Alice in the portal. Open the EHR and find it on the Tracking Board. Check in the patient and open the encounter.
- Use `billing@example.com` to practice claims, ERAs, and patient balances. Sign in as `manager@example.com` to see the read-only Billing view.
- Open the patient’s visits or messages in Expo to see changes saved by the web apps during the session.

Other seeded staff accounts include `staff@example.com` and three clinicians:
`dr.chen@example.com` (Dr. Maya Chen, family medicine), `dr.torres@example.com`
(Dr. Samuel Okafor, cardiology; the login predates his name) and
`dr.raman@example.com` (Dr. Priya Raman, endocrinology). The second seeded
patient is `bob.johnson@example.com`. Use fictitious data for practice.

### Alice’s story

Seed dates are relative to the moment the database is created, so a fresh seed
always tells the same story:

- Her next visit is a lipid panel review with Dr. Maya Chen in four days. Her
  intake paperwork for it is partly done: contact details submitted, medical
  history started, insurance and consent still to do.
- Her lipid panel from last week came back with LDL at 142 mg/dL, and Dr. Chen
  sent an unread message about it four days ago.
- Dr. Chen asked Dr. Samuel Okafor (cardiology) to look at the result. He
  messaged Alice three days ago that her heart risk is low and no cardiology
  visit is needed; she has read it and replied.
- About five months ago she saw Dr. Priya Raman (endocrinology) for an A1C
  screening because of a family history of diabetes. Her A1C was a normal 5.5%.
- Lisinopril 10 mg, sent to Riverbend Pharmacy three weeks ago, runs out five
  days after the visit and has two refills left.
- She owes a $45.00 copay from her last blood pressure follow-up.

Every patient, clinician, payer (such as Lakeshore Health Plan), pharmacy and
reference lab (such as Northfield Reference Lab) in the seed is fictional.

## Start with fresh demo data

Stop the stack with Ctrl+C. Run `npm run db:reset` to move your old database into a timestamped folder under `apps/api/data/backups/` and seed a new one. Use `npm run db:seed` to initialize a missing database without replacing an existing one.

To switch sessions without moving the existing file, choose a new directory. The API seeds
a new database there and your previous session remains available at its original path.

```sh
CARECONNECT_DATA_DIR="$PWD/data/session-02" npm run dev
```

If the API port is occupied, start the web stack with `PORT=5501 npm run dev`.
For Expo, set `EXPO_PUBLIC_API_URL` to the matching API URL.

To run the apps against another environment, set its account domain and API port in a root `.env`. See [.env.example](.env.example) for the web and Expo variables.

## Work on the app

See the [contributor guide](CONTRIBUTING.md) for verification commands, [architecture](ARCHITECTURE.md) for project boundaries and the [design system guide](DESIGN-SYSTEM.md) for component ownership. Read [security guidance](SECURITY.md) before enabling phone access.

CareConnect was inspired by [Ottehr](https://github.com/masslight/ottehr).
It is available under the [MIT license](LICENSE).

## Engineering handbook

See [team responsibilities](docs/engineering.md), the [product backlog](docs/product/backlog.md) and [manual review policy](docs/quality.md). The [baseline manifest](docs/baseline.json) identifies the source edition. Keep a pristine copy with its lockfile for repeatable setup. Start each investigation in a separate copy with its own database. Database reset does not undo source edits.

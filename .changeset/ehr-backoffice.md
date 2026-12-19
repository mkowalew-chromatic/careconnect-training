---
'@careconnect/ehr': minor
'@careconnect/api': minor
'@careconnect/api-client': minor
---

Rework the EHR back office around worklists backed by real data. Claims open on a worklist with saved views (Ready to submit, Rejected, Denied, Older than 30 days), claim numbers, date of service, age, denial or rejection reason and balance; search, status, date-of-service range and sort apply before paging. Charts plot billed charges and payments received by month and billed charges by payer from the same ledger, replacing the estimated collections figure. Claims show their key facts and pre-submission checks, submit only after the checks pass, and support ICD-10 validation, notes and X12 copy or download. Patient AR shows aging buckets, last payment and last statement, and records payments with method, reference, confirmation and a receipt. ERAs import from validated 835 content, show posting status and adjustment reasons, and post or unpost lines to claims.

The lab inbox lists outside results with the reported patient, ordering provider, lab, high and low flags and reference ranges, matches them through a side-by-side comparison with the chart, and allows undo. Lab and imaging order pages list every order with search and status filters. Reports show today's appointments, no-show rate and weekly appointments from the schedule, with defined report columns and CSV export. Fax validates numbers and page counts, shows pages and received times, and supports undoing a match. Video visits show who the visit is with and have mute, camera and end-visit controls. Administration lists staff only and uses one section menu.

The API adds claim numbers, denial and rejection reasons, ERA adjustment codes, statements, lab result identifiers and match history (migration 0004), plus endpoints for claim checks, monthly billing totals, payments, statements, the lab inbox, orders and reports. Patient balance now excludes draft claims and subtracts insurance payments.

---
'@careconnect/portal': patch
---

Harden the patient portal's high-stakes flows. Cancelling a visit always goes through the confirmation flow, which restates the visit. Booking can no longer be confirmed with missing details, and the patient details step starts from the signed-in account. Test results and message threads open from the keyboard. Booking, walk-in, paperwork, refill, payment and page loads now explain failures and offer a retry instead of failing silently.

---
'@careconnect/api': patch
'@careconnect/ehr': patch
'@careconnect/portal': patch
'@careconnect/portal-mobile': patch
---

Run the training API on port 5500 by default. The web and Expo clients use the local API on that port. The API binds to loopback unless a trainer explicitly enables access for a phone.

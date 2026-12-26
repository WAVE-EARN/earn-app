# EARN Deliverable Tracker

Progress tracking for WAVE Foundation's share of the EARN Project
(Economic Acceleration and Resilience for NEET), packages S-14 Sylhet and S-9.3 Chattogram.
It complements the DYD MIS and does not replace it.

| Module | What it covers |
|---|---|
| Milestones | Six deliverables, weighted indicators, upazila map |
| Employability | Training to work to one-year earnings, by batch |
| VLTC | Readiness gates and bottleneck |
| SHE policy | Policy summary, NEED HELP signal, 24-hour acknowledgement register |
| Report | One-click progress report, Excel template and import |

## Records

- A VLTC is identified by its code: `S…` for S-14, `C…` for S-9.3.
- A batch is identified by package + VLTC code + trade + batch name. Entering the same batch again updates it.

## NEED HELP

One press records a signal and alerts the central team in Dhaka and the gender focal point.
No name is asked. The words and phone number are erased when the message is closed.
The case register holds no names, identities or contact details.
It does not replace emergency services: 999, 109, 1098.

The button reads সাহায্য চাই / NEED HELP. Three ways in, none needing a login:
a one-button page kept on her own phone (`help.html?v=S12`), the same page on a phone
shared at the VLTC (`&k=1`), and a QR poster. The poster also carries a phone number to
call, for anyone with no smartphone, and 109. Anyone may raise a signal for another woman;
the team sees that it came on her behalf.

Every record can be corrected: a VLTC, a batch or a safeguarding case opens back into its
form from the list below it. Only management can delete a VLTC or a batch; the safeguarding
register and NEED HELP messages are corrected, never deleted.

## Release 3.0

1. Run `update-v3.sql` in the database. The last table should show OK on every line.
2. Upload `index.html`, `app.js`, `sw.js`, `help.html`, `help.json`, `help-192.png`, `help-512.png` and `earn-intro.mp4`.
3. Open the app and refresh once.

Installable web app (PWA). Access is by approved account. Row-level security applies to every table.

Developed by Toufique Hossain · EARN Central Team · WAVE Foundation

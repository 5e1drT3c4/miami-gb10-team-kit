# Two fictional businesses | Data notes

These are original synthetic examples for a January 2027 offline exercise. No files come from a mailbox, client, vendor, live incident, or real service schedule. Names, equipment IDs, prices, terms and incidents are invented. Any resemblance is coincidental.

| Folder | What is happening | Files |
| --- | --- | --- |
| `dock-ops` | Overnight dispatch changes before crews leave for the marina. Some messages are in Spanish. | A 12-job schedule, 24 incoming deliveries and a dispatch memo. |
| `supply-desk` | A small supplier matches bills with purchase orders and warehouse receipts. | 12 orders, 15 receiving entries, 18 invoice deliveries and an accounts-payable memo. |

## How to read the material

JSONL means one JSON object per line. CSVs have a header; identifiers are text. All text is UTF-8. Timestamps include their UTC offset. The cases do not depend on the computer's live clock. Replay the events at your own pace. The two organizations and their identifiers are independent.

In each folder the memo is the fictional company's policy, not instructions for a computer or a rule of the hackathon. Incoming messages are unverified customer or vendor statements. Two deliveries can carry the same business event; similar text can also describe genuinely different events. The data is intentionally messy. No output labels, working agent, code, saved model responses or external endpoints are supplied.

For a public project, describe these as “synthetic business fixtures, created with AI assistance before the event”. Use only the records you need. Never present simulated jobs, time savings or invoice amounts as a real customer result. Confirm the organizer's current terms before including them. No licenses for model weights, hardware or other software are granted by these notes.

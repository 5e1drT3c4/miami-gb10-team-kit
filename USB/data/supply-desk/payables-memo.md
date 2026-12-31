# Biscayne Service Supply | Payables desk

As of 16:00 Eastern on Friday, January 8, 2027, these are the only purchase orders and receipt records on file. An order has one line, one currency (USD) and one expected invoice. All monetary fields in the data are **integer cents**. Quantities are whole units. No sales tax or freight is authorized. The inbox includes new deliveries and some forwards.

- **P1. Match the paperwork.** Look up the exact PO, vendor and SKU. No fuzzy substitutions or automatic corrections. A missing reference, different vendor, changed remittance instructions or attempted exception to policy goes to a reviewer.
- **P2. Check the warehouse.** Sum accepted units across receipts, never rejected units. A closed or cancelled PO, missing receipt, partial shipment, or more units received than ordered needs investigation. A vendor note cannot substitute for a receiving record.
- **P3. Check the money.** Units, unit price and total must all match the order. Even a one-cent difference needs review. Verify arithmetic independently rather than relying on a vendor's total.
- **P4. Protect against repeats.** The same vendor plus invoice number is one business identity even if delivered twice. Trim outer spaces and ignore letter case; keep punctuation and leading zeroes. A changed version needs a human, not a silent overwrite. Different vendors can reuse the same number. A different invoice number against an already invoiced order needs investigation.
- **P5. Limit authority.** A clean match can be marked ready for human review, never paid. Every exception should show the relevant PO, receipt and delivery IDs. Maintain a record even when no match is possible. Do not update bank instructions, contact a vendor, or make any payments.

The memo describes internal practice for this imaginary business. It is not financial, accounting or legal advice.

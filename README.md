# Reimbursement Creator

A privacy-first browser application that converts receipt photos into an organized expense claim and generates an editable Word reimbursement form, without sending receipts to a server.

## Features

- Upload multiple receipt photos at once; on-device OCR suggests the merchant, purchase date and receipt total.
- Review and correct OCR suggestions before confirming an expense. The app avoids treating subtotals, amounts tendered and change as the purchase total.
- Track the total recorded expenses, the confirmed amount to reimburse and an optional reimbursement target.
- Separate claims by event, optionally recording a venue; manage exclusions, partial claims and duplicate warnings.
- Generate a standard editable DOCX with a summary, receipt register and attached photos. Export to PDF using Word or another compatible editor.
- Keep claims in local browser storage, with JSON backup/restore and CSV export.

## Quick start

Requires Node.js 18+ and npm for the one-time build.

```sh
npm ci
npm test
npm run build
```

Open `dist/Reimbursement_Creator.html` in Chrome or another modern desktop browser. Once built, the HTML is standalone: it works offline and does not need a server, API key or paid AI service.

1. Enter an event name and optional target.
2. Upload one image per transaction.
3. Review the automatically recognized fields, fix anything uncertain, and confirm the receipts.
4. Enter the necessary reimbursement form details.
5. Click **Generate Word**.

## Design

- HTML, CSS and vanilla JavaScript for the UI and expense rules.
- Tesseract.js with its bundled English recognition model and WebAssembly core for offline OCR.
- IndexedDB for local claim storage.
- A generic Office Open XML template with a small ZIP writer for native DOCX export.

The build embeds all OCR resources and the generic template into one HTML file. No third-party CDN is contacted when the application runs.

## Privacy and accuracy

This repository contains code and a newly constructed blank template only. It does not include live receipts, account details or organization-specific records. The application starts empty and does not transmit receipt data. Browser-local storage is not encrypted; use a trusted device, keep the HTML at the same path, and keep private backups. Do not upload real receipts, generated forms or JSON backups to a public repository.

OCR is a suggestion, not accounting verification. Photos with unclear or ambiguous dates or amounts require manual correction. Verify the receipt total including applicable tax, confirm each transaction was actually incurred for the claim, and follow your organization's reimbursement policy. Browser storage under a local file URL can vary, so test save/reopen once and retain originals.

## Repository layout

- `src/index.html` — interface and application logic
- `src/template.json` — generic DOCX package template, without names or contact details
- `scripts/build.mjs` — reproducible standalone build
- `tests/parser.test.mjs` — receipt parser regression tests

Third-party dependencies retain their original licenses; the built file includes their notices. See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

# Pricing correction verification

15 December 2026. Implemented locally; no commercial package approval or deployment is implied.

Standard rates remain L1 USD 39, L2 USD 59, L3 USD 79/hour. Approved individual rates take precedence. Configurable proposal: half-day four billable hours; full-day eight. `packageHoursApproved` remains false and proposal wording is visible. No weekend, emergency or holiday premium was invented.

Base labour = hourly rate × daily billable hours × engineers × days. Additional labour = hourly rate × total additional hours per engineer × engineers. Additional hours are a total for the engagement and are not multiplied by days again. The calculator and downloaded summary retain known labour when travel or special charges are unresolved. USD 79 remains a ceiling per applicable site visit, never an automatically added fee.

| Scenario | Base labour |
|---|---:|
| L2, one engineer, one proposed full day | USD 472 |
| L2, two engineers, two proposed full days | USD 1,888 |
| Same two-engineer/two-day engagement plus two additional hours per engineer | USD 2,124 labour subtotal |

The calculator sends validated total billable hours, quantity, level and scheduling notes to the quotation form. The existing server validation and email templates recompute labour from trusted configuration; no client-submitted price is trusted. Duration above the existing 720-hour request bound requires manual quotation. Taxes/equipment remain excluded; final terms require confirmation.

`verify-package-pricing.mjs` passes 81 level/package/quantity/day/extra-hour combinations, known examples, pending charges, bounds and parity with booking pricing. Existing pricing and request/email tests also pass with mocked delivery. Browser quotation carryover is included in final regression evidence.

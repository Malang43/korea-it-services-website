# Approved pricing and final local review

Owner approval received in this chat on 11 December 2026:

> Publish the approved hourly rates for L1 ($39), L2 ($59) and L3 ($79), with applicable travel charges capped at $79 per site visit.

The previous configuration had no approved numeric rates. That was the conflict with the reference image; the approval above resolves it. `src/lib/pricing.ts` now holds the approved category rates and travel ceiling. No rate is duplicated as an independent pricing configuration.

- L1: USD 39 per hour per engineer.
- L2: USD 59 per hour per engineer.
- L3: USD 79 per hour per engineer.
- Applicable travel: at most USD 79 per site visit. The ceiling is not a flat fee and is not multiplied by engineer count. Actual travel and visit requirements require manual confirmation.

The homepage, engineer capabilities, pricing page, booking form, quotation form, estimate exports and both customer/business email languages read the same source. A selected L1/L2/L3 category is carried into the existing request workflow. Hourly labour = approved category rate x requested hours x engineer count (and working days in the planner). Server email templates recompute from validated request fields; submitted client prices are ignored.

The approval does not establish half-day/full-day hours, overtime rates, taxes or weekend premiums. These remain quotation items. Legacy Standard/Senior/Please recommend requests remain valid without inventing a mapping to an approved category. Travel and special-charge requests do not generate a falsely complete numeric total. All requests remain subject to manual confirmation.

No deployment, push, credential edit, DNS change or hosting purchase was performed.

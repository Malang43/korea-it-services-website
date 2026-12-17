# Engineer publication management

Private source: `Engineers/profiles.private.json` (ignored by Git). Original photographs and the unassigned CV draft stay in this ignored directory. Never move them into `public` or import them into application code.

This is the single centralized approval file for all ten engineers. Existing proposed names, photographs, descriptions, skills, levels, cities and standard rates are retained. Confirm each record independently using these fields:

| Confirmation | Field and approved value |
|---|---|
| Photo-use consent | `photoConsentStatus: "approved"` |
| Technical-profile accuracy | `profileDataApproved: true` |
| Engineer level | Check `level`, then set `levelConfirmed: true` |
| Service location | Check `region`, then set `locationConfirmed: true` |
| Working languages | Enter only confirmed values in `languages`, then set `languagesConfirmed: true` |
| Premium status | Check `premium`, set `premiumStatusConfirmed: true`; premium profiles also require `premiumApproved: true` |
| Individual publication approval | `publicationStatus: "approved"` |

`proposedLanguages` is a private planning note, never a public claim: English and Korean for Jeff, Kim and Park; English for the other seven. Copy these values into `languages` only after confirmation. Premium styling remains proposed for Jeff, Kim and Park. All newly added confirmation fields currently remain false.

For a verified rating, supply `averageRating`, `verifiedReviewCount`, `ratingUpdatedAt` and `ratingVerificationStatus: "verified"`. For verified completed orders, supply `completedOrderCount` and `completedOrdersVerified: true`. Otherwise keep the existing null/unverified fields. Missing reputation data displays “New Profile”; it never produces invented stars or order counts.

Edit proposed details there. Keep `publicationStatus: "draft"` until the individual details, photo permission, location and working languages are confirmed. Record premium approval separately. Qualifications, experience, individual rate overrides, ratings and completed orders require their corresponding verification flags and evidence fields. Do not mark fields verified merely to enable publication.

Run `node scripts/prepare-engineer-profiles.mjs` to generate optimized private draft portraits. The same command publishes only fully approved records into `src/data/published-engineers.ts` and managed anonymous public portrait paths. It strips image metadata, preserves exact approved display names, checks safety gates and leaves originals intact. Current published manifest contains zero records.

Run `node scripts/verify-engineer-profiles.mjs` after changes. Standard rates come from the shared pricing configuration: L1 $39, L2 $59, L3 $79 per hour; applicable travel is capped at $79 per eligible site visit. Requests require manual confirmation.

For this review only, start `node verification/engineer-profile-integration/preview.mjs` while the production application runs locally on port 3002. Review at port 3107. This private proxy contains the proposals and mocked APIs; do not deploy it. Restart it after editing private data. Do not change publication flags to obtain a preview.

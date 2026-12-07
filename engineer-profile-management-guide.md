# Engineer profile management guide

Edit src/lib/engineers.ts only. The engineers array is intentionally empty. The working fallback is Request a suitable engineer. No samples are deployed.

Add an Engineer object with a unique id, approved displayName, title, level, service categories, skills, certifications, yearsExperience, languages, regions and rates. Leave unknown hourly/halfDay/fullDay rates null. Store approved publication photographs in public/images/engineers and reference a local path. Remove metadata and identifying customer information before publication. Obtain and retain explicit publication consent outside this repository.

Set publicationApproved=true only after approval. The UI filters the list through publishedEngineers, and the API rejects IDs outside this list. credentialsVerified must reflect actual evidence; the UI does not infer a verification badge. Optional availability must include an expiry and be supported by actual verified data; current UI deliberately presents availability upon manual confirmation. Do not add personal email/phone fields. No real profiles or numeric rates were provided for this release.

To edit, change only the relevant object, run npm.cmd run lint, npx.cmd tsc --noEmit and npm.cmd run build. To unpublish, set publicationApproved=false; to remove permanently, remove its object. Rebuild/redeploy static pages. Customers may retain old page data, but the deployed API validates the current published list. Filtering supports a single search across city, service, skill, level and language. Current request pricing remains centralized in src/lib/pricing.ts; adding an engineer profile does not create a final quote or promise availability.

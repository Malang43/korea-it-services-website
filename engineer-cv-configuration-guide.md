# Engineer mini-CV administration

16 December 2026. Existing names, photographs, levels, premium approvals, regions, languages and rate precedence are retained. Homepage cards remain concise. The expanded copy is in `src/content/engineer-mini-cv.json`; categorized descriptions are in `src/content/engineer-skill-details.ts`. These describe the existing approved skill areas and customer preparation, not new employment or certification claims.

## Verify each person before adding personal claims

Use `engineer-mini-cv-verification-requirements.csv` for the ten individual identities. The original unassigned private CV must not be assigned to any photograph without an explicit identity match and publication consent. No individual currently has verified years, proficiency levels, employment entries or approved projects in the public data. Existing working languages are shown separately, without invented fluency labels or percentages. Current public ratings and order counts remain absent where evidence is unavailable.

For each engineer, obtain the approved professional experience duration, English level and Korean level separately. Supported levels are Native, Fluent, Advanced, Professional working proficiency, Intermediate, Conversational and Basic. Publish an exam name/result only with genuine evidence and consent. Obtain explicit approval for employer/client names, periods, responsibilities, technologies, achievements and any photographs; do not store confidential evidence in public source files. Confirm that a project belongs to this engineer rather than to an unassigned CV or another team member.

## Configure optional CV sections

`src/lib/engineer-cv.ts` defines `EngineerCv`, `ExperienceEntry`, `ProjectEntry` and `ApprovedFact<T>`. The `engineerCv` map is keyed by the existing opaque engineer ID. It is intentionally empty until individual facts are verified. The complete blank format is `engineer-cv-configuration-template.json`; it is a configuration reference, not an article-CMS import file.

Each optional fact needs both `verified: true` and `publicationApproved: true` to render. Keep evidence, consent documents and drafts in ignored private management files; add only approved public projections to the source map. The gates are publication checks, not evidence that an assertion is true. An authorized representative must actually verify it. Code/configuration changes still require the later consolidated release; this is not a new engineer-administration CMS.

The map supports independent language proficiency and language qualifications, categorized skills, platform labels, multiple dated employment entries, qualifications and multiple projects. A project supports title, optional approved customer, industry, location, scope, responsibilities, technologies, keywords, deliverables, verified outcomes and approved photographs. An employment entry supports optional approved employer, role, period, environment, responsibilities, technologies and achievements. Omit optional employer/customer names when disclosure is not authorized. Use bilingual human-reviewed text. Photos must be reviewed local `/images/` assets with approved descriptive alternatives; no remote or private-file path is accepted by the renderer.

Years of experience remain in the established public Engineer fields and private publisher: set an actual positive `yearsExperience` with `experienceVerified` only after individual confirmation. Existing verified text, individual rates, premium state, reputation and completed-order approvals keep their original gates. A zero placeholder is never displayed as zero years of professional experience.

## Current review example

Open `verification/mini-cv/engineers--oit-f8b2a288be87-en.html` and its `-ko.html` counterpart for Deep's complete currently supported profile. The header shows the original photo/name, L2, Seoul, English Native and Korean Expert, hourly pricing and booking action. The page contains the unique summary, categorized technical skills, service scope, pricing, visit preparation and FAQs. The employment timeline, project portfolio and qualifications are implemented but hidden because no approved individual records exist; the owner-confirmed language proficiency is displayed. The isolated test renders those optional sections using synthetic values in memory, then verifies that withdrawing approval hides them. Synthetic values are never saved to application content or preview files.

## Blog links and regression checks

Engineer pages now select related articles by the existing article `engineers` relationship. Service pages retain their existing relationship. Both use the approved-content provider and a second publication/due-time filter. Thirty unapproved articles remain private and produce no public links. Once an approved article is due, these dynamic sections can show it without a daily code deployment. Existing cache rules and publication gates are retained; production Netlify behavior still needs release-time validation.

Run `node scripts/verify-mini-cv-services.mjs`, `npm.cmd run typecheck` and the focused commands in `mini-cv-service-regression-report.md` before release. Human review is still required for the new wording and Korean readability. None of these changes approves a person for a new technical skill or creates a project history.


The shared public projection is now in src/lib/engineer-presentation.ts. Homepage and directory cards, the actual View Profile popup and standalone pages share it. Unconfirmed levels are explicitly labelled pending confirmation; evidence-gated optional personal sections remain withheld. Actual homepage navigation acceptance and screenshots are in customer-facing-correction-report.md.


## Final pre-deployment revision,16 December2026

The latest owner request supersedes earlier level placeholders and ordering. Lee is first; Korean Native and English Expert are confirmed. Other engineers show approved language names without unconfirmed level labels. The current six categories are Native, Expert, Advanced, Intermediate, Conversational and Basic. Missing employment, years, projects, qualifications and manufacturer-specific records remain private. Use verification/predeployment/private-engineer-approval.json. The rewritten biographies and service content require the latest owner rebuild and actual browser acceptance; see final-predeployment-corrections-report.md.


Latest language update: the supported descriptive labels are Native, Expert, Full Professional Proficiency, Professional Working Proficiency, Advanced, Intermediate, Conversational and Basic. They are not certificates. Lee has Korean Native / English Expert; Deep has English Native / Korean Expert. Use engineer-language-approval-table.csv as the consolidated approval worksheet for everyone else.

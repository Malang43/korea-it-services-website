# International phone validation

Date: 10 December 2026 (Asia/Karachi). Local implementation only. No commit, push, deployment, DNS, provider or hosting environment changes.

## Dependency and behavior

Added exact version `libphonenumber-js@1.13.18`, installed with lifecycle scripts disabled. Baseline audit and installation audit reported zero vulnerabilities; the final audit is saved in [npm-audit.json](verification/premium-redesign/npm-audit.json). No large UI or animation library was added. The maintained max metadata provides region-specific digit validation for mobile and landline numbers. [Primary library documentation](https://github.com/catamphetamine/libphonenumber-js).

The shared client component lists all 245 metadata-supported countries and territories, localized country names and dialing codes. South Korea is the default. Search accepts country name, ISO code or dialing code. Native buttons support Tab, Enter and Space; Escape closes the panel. Labels and hints are accessible. Flags are omitted to keep the selector readable across platforms.

National numbers are parsed with the selected region, including national trunk prefixes. Valid international pasted numbers select the appropriate region. Valid values display national formatting and submit E.164 in the existing phone/WhatsApp payload keys. Invalid values remain editable and block advancement. Country choices are retained through unmounting a booking step, including incomplete entries. External synchronized WhatsApp values derive the displayed country from the parsed number.

Applied to RequestForm in both languages (booking/quotation) and the legacy shared QuoteFormClient used by older enquiry surfaces. Both request and legacy enquiry server validators require valid international metadata-based numbers. Existing field length limits, control-character rejection, required fields and spam protections remain.

## Verified cases

`verification/premium-redesign/phone-tests.mjs` passes twelve valid cases: Korean mobile and Seoul landline, Pakistani mobile, US, UK landline, India, UAE, Japan, Singapore, China, Germany landline and Australia. National trunk prefixes normalize to expected E.164 values. Six invalid cases cover short numbers, invalid ranges, script text, header injection and server payloads missing an international prefix.

Browser checks cover Korean national input, Pakistan search/selection and national input, UK international paste, automatic country selection, WhatsApp synchronization after contact changes, retained values after Previous and review edits, and responsive contact layouts in both languages.

The optional same-contact checkbox copies and continues synchronizing WhatsApp. The separate existing consent checkbox is retained; synchronization does not grant consent or send WhatsApp messages. Owner email WhatsApp links require both consent and a valid number. No WhatsApp API was introduced.

Number validity depends on the pinned metadata snapshot; future numbering-plan changes need a normal reviewed dependency update. Validation does not prove number ownership or WhatsApp registration.

## Additional typography pass

Phone controls and labels now use 16px text in both languages, with a full-width national input below country selection and a readable 14px hint. Open-selector accessibility and keyboard Escape checks pass. Parsing, synchronization, consent and server validation logic are unchanged, and the existing validation/browser cases were rechecked. Current screenshots appear in the [updated visual review](verification/premium-redesign/additional/review.html).

Release follow-up: the owner subsequently authorized a single release after final passing checks. This document records the local redesign review; consult redesign-release-verification-report.md for final regression, deployment and live evidence.

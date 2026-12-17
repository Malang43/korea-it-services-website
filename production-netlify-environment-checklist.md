# Consolidated Netlify Production environment checklist

Owner approved korea-it-website-dev as the initial production CMS. Preserve its existing keys, schema and all30 drafts/60 versions. No new project or purchase is needed. Credits are reported available; the owner explicitly maintains the push hold. Actual dashboard settings are not accessible here and must be confirmed in one pass.

| Variable | Value or source | Scope | Secret | Local file configured | Actual Netlify setting |
| --- | --- | --- | --- | --- | --- |
| NEXT_PUBLIC_SITE_URL | https://onsiteitdesk.com | Build + runtime | No | Present | Unknown - dashboard confirmation required |
| CMS_PROVIDER | supabase | Build + runtime | No | Present | Unknown - dashboard confirmation required |
| SUPABASE_URL | Existing korea-it-website-dev project URL; owner-approved initial production CMS | Server runtime | No | Present | Unknown - dashboard confirmation required |
| CMS_ENVIRONMENT | production in Netlify; keep local development read-only | Server runtime | No | Present as development | Unknown - dashboard confirmation required |
| SUPABASE_SECRET_KEY | Existing working server secret for korea-it-website-dev; copy privately; do not rotate or expose | Server runtime | Yes | Present | Unknown - dashboard confirmation required |
| BLOG_ADMIN_ENABLED | true after acceptance | Build + runtime | No | Present | Unknown - dashboard confirmation required |
| BLOG_ADMIN_SECRET | Separate random production admin secret, at least32 characters | Server runtime | Yes | Present | Unknown - dashboard confirmation required |
| BLOG_ADMIN_NAME | Owner-approved genuine reviewer name/team | Server runtime | No | Not set | Unknown - dashboard confirmation required |
| BLOG_ADMIN_ORIGIN | https://onsiteitdesk.com | Server runtime | No | Present | Unknown - dashboard confirmation required |
| BLOG_PUBLICATION_APPROVED | true for approved CMS release; drafts still require editorial approval | Build + runtime | No | Present | Unknown - dashboard confirmation required |
| SEARCH_LAUNCH_APPROVED | true for approved launch | Build | No | Present | Unknown - dashboard confirmation required |
| SEARCH_INDEXING_APPROVED | true for approved launch | Build | No | Present | Unknown - dashboard confirmation required |
| CONTENT_PUBLICATION_APPROVED | true for approved launch | Build | No | Present | Unknown - dashboard confirmation required |
| RESEND_API_KEY | Retain existing working Netlify value | Server runtime | Yes | Not set | Unknown - dashboard confirmation required |
| CONTACT_TOKEN_SECRET | Retain existing working strong value | Server runtime | Yes | Not set | Unknown - dashboard confirmation required |
| CONTACT_FROM_EMAIL | Retain verified sender on notify.onsiteitdesk.com | Server runtime | No | Not set | Unknown - dashboard confirmation required |
| CONTACT_TO_EMAIL | Retain working Zoho recipient; default info@onsiteitdesk.com | Server runtime | No | Not set | Unknown - dashboard confirmation required |
| CONTACT_DELIVERY_ENABLED | Retain existing true only if corresponding production acceptance is satisfied | Server runtime | No | Not set | Unknown - dashboard confirmation required |
| CONTACT_PRIVACY_APPROVED | Retain existing true only if corresponding production acceptance is satisfied | Server runtime | No | Not set | Unknown - dashboard confirmation required |
| CONTACT_E2E_APPROVED | Retain existing true only if corresponding production acceptance is satisfied | Server runtime | No | Not set | Unknown - dashboard confirmation required |
| CONTACT_RATE_LIMIT_VERIFIED | Retain existing true only if corresponding production acceptance is satisfied | Server runtime | No | Not set | Unknown - dashboard confirmation required |
| GOOGLE_SITE_VERIFICATION | Preserve existing verified-property token if configured; optional | Build + runtime | No | Not set | Unknown - dashboard confirmation required |
| BING_SITE_VERIFICATION | Preserve existing verified-property token if configured; optional | Build + runtime | No | Not set | Unknown - dashboard confirmation required |
| NAVER_SITE_VERIFICATION | Preserve existing verified-property token if configured; optional | Build + runtime | No | Not set | Unknown - dashboard confirmation required |
| CONTACT_PHONE | +821064920015 — owner supplied business and emergency number, 17 December | Build + runtime | No | Source default configured | Unknown - dashboard confirmation required |
| BUSINESS_WHATSAPP_NUMBER | +821064920015 — owner supplied WhatsApp number, 17 December | Build + runtime | No | Source default configured | Unknown - dashboard confirmation required |
| INDEXNOW_ENABLED | Preserve existing approved setting; optional | Server runtime | No | Present | Unknown - dashboard confirmation required |
| INDEXNOW_KEY | Preserve existing key if enabled; optional | Server runtime | No | Not set | Unknown - dashboard confirmation required |
| INDEXNOW_SUBMISSION_APPROVED | Enable only for owner-approved submissions; optional | Server runtime | No | Present | Unknown - dashboard confirmation required |
| CMS_PRODUCTION_BUILD | Compiled automatically true only for a Netlify production build; do not set manually | Build-generated constant | No | Not a local setting | Automatic; no dashboard variable required |
| SITE_INDEXING_BUILD_APPROVED | Compiled automatically from approved build context/origin/search gates; do not set manually | Build-generated constant | No | Not a local setting | Automatic; no dashboard variable required |
| CONTACT_PRODUCTION_BUILD | Existing compiled production-build flag; do not set manually | Build-generated constant | No | Not a local setting | Automatic; no dashboard variable required |

Set manual entries in the Production context. Server runtime secrets must be available to Functions; build-only scope is insufficient for dynamic CMS operations. Keep previews/local review unindexed and email delivery disabled. Preserve existing approved business identity/contact/branding variables, Zoho mailbox/DNS and the working Resend sender/recipient configuration. Never put secrets in NEXT_PUBLIC_ variables or Next config env. The generated constants above are non-secret booleans only.

CMS_TEST_PROJECT_REF, CMS_MOCK_FILE and SUPABASE_PUBLISHABLE_KEY are not production backend requirements. BLOG_TIMEZONE/BLOG_PUBLISH_TIME are optional CLI overrides; the stored schedule already specifies09:00 Asia/Seoul, equivalent to05:00 Asia/Karachi. No paid AI variable is required.

The newly protected project is read-only for local development/test writes. Production saves require the owner-authenticated production administrator plus CMS_ENVIRONMENT=production and the compiled CMS_PRODUCTION_BUILD=true. RLS and server-key restrictions are unchanged. Protection against accidental tests is not a substitute for protecting the service-role key.

Confirm all manual Production entries without sending their secret values. Do not push/deploy until the owner lifts the explicit hold and final acceptance passes.

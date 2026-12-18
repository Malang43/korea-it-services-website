> Superseded for current scheduling/release authorization by [the daily launch strategy](final-blog-publishing-strategy.md) and [the owner-review calendar](daily-30-day-editorial-calendar.md). This file is retained as historical evidence. No deployment or activation is authorized by this older document.

# One consolidated owner action batch

Do not send keys or passwords in chat. No push/deployment will occur until these prerequisites are satisfied.

1. Credits are reported available; keep the explicit push hold. Confirm the existing main-branch auto-deploy connection and final production dashboard configuration. A credit-based plan currently needs15 credits for one successful production deploy plus capacity for runtime/traffic. No credit purchase is authorized.
2. The approved initial production CMS is the existing korea-it-website-dev project. Use its existing URL/server key privately in Netlify, with CMS_ENVIRONMENT=production. Do not create a project, rerun initialization/import SQL, rotate the working keys or modify schema/RLS unnecessarily. Preserve all30 articles/60 versions. Local development writes are blocked; production administration becomes the normal editing path.
3. Review `final-article-editorial-approval-list.csv` as one batch. Confirm the genuine organizational byline, technical accuracy and Korean wording, and identify any corrections or articles withheld. Current records remain30 drafts. Deployment authorization alone is not treated as article editorial approval.
4. Apply/confirm `production-netlify-environment-checklist.md` (the matching CSV is an export of the same table) in one Netlify Production dashboard pass, preserving existing email delivery, business identity/contact settings and search verification tokens. Confirm done without exposing values. Set runtime secrets in Functions scope as well as any necessary build scope. No paid AI service is required. Keep actual scheduling until the accepted deployment is live.
5. Complete this single local build/restart in the existing VS Code PowerShell terminal. First press Ctrl+C. This enables read-only public CMS retrieval for acceptance, while all30 unapproved drafts remain private. Email sending and search indexing stay off locally. Leave the server running and confirm Ready.

```powershell
Set-Location -LiteralPath 'D:\Bhai Muzahir Website'
$env:NEXT_PUBLIC_SITE_URL='https://onsiteitdesk.com'
$env:CMS_PROVIDER='supabase'
$env:BLOG_ADMIN_ENABLED='true'
$env:BLOG_ADMIN_ORIGIN='http://127.0.0.1:3103'
$env:BLOG_PUBLICATION_APPROVED='true'
$env:CONTACT_DELIVERY_ENABLED='false'
$env:SEARCH_LAUNCH_APPROVED='false'
$env:SEARCH_INDEXING_APPROVED='false'
$env:CONTENT_PUBLICATION_APPROVED='false'
Remove-Item Env:CMS_MOCK_FILE -ErrorAction SilentlyContinue
Remove-Item Env:BLOG_ADMIN_SECRET -ErrorAction SilentlyContinue
npm.cmd run build
if ($LASTEXITCODE -eq 0) {
  npm.cmd run start -- --hostname 127.0.0.1 --port 3103
}
```

The earlier automatic approval review rejected agent-run startup as “blocked by policy”; this owner-run command is required to avoid bypassing that restriction. It performs no Netlify deployment. It leaves Supabase keys unchanged and does not approve/schedule any article.

After Ready, current-build browser/style/accessibility/SEO/performance and protected-CMS tests must pass. Then the final staged diff/secret review, one commit, one push and one Netlify deployment can proceed only after the owner explicitly lifts the current push hold. After successful production acceptance, generate concrete calendar dates and schedule only editorially approved pairs. No new publication date is claimed before that point.

# One local rebuild for final acceptance

The earlier automatic approval review rejected agent-run server startup as **blocked by policy**. The owner must run the following command in the normal VS Code PowerShell terminal. It does not change credentials or deploy. Do not run it in parallel with another build of this project.

```powershell
Set-Location -LiteralPath 'D:\Bhai Muzahir Website'
$reviewServerIds = Get-NetTCPConnection -LocalPort 3103 -State Listen -ErrorAction SilentlyContinue | Select-Object -ExpandProperty OwningProcess -Unique
foreach ($reviewServerId in $reviewServerIds) {
  if ((Get-Process -Id $reviewServerId).ProcessName -ne 'node') { throw 'Port 3103 is not owned by Node; stop and inspect it.' }
  Stop-Process -Id $reviewServerId
}
$env:CMS_PROVIDER='supabase'
$env:NEXT_PUBLIC_SITE_URL='https://onsiteitdesk.com'
$env:BLOG_ADMIN_ENABLED='true'
$env:BLOG_ADMIN_ORIGIN='http://127.0.0.1:3103'
$env:BLOG_PUBLICATION_APPROVED='false'
$env:CONTACT_DELIVERY_ENABLED='false'
$env:SEARCH_LAUNCH_APPROVED='false'
$env:SEARCH_INDEXING_APPROVED='false'
$env:CONTENT_PUBLICATION_APPROVED='false'
Remove-Item Env:BLOG_ADMIN_SECRET -ErrorAction SilentlyContinue
Remove-Item Env:CMS_MOCK_FILE -ErrorAction SilentlyContinue
npm.cmd run build
if ($LASTEXITCODE -eq 0) { npm.cmd run start -- --hostname 127.0.0.1 --port 3103 }
```

Leave the terminal running and confirm **Ready**. The review address is http://127.0.0.1:3103/. It will serve the revised biographies, Lee's ordering/languages, commercial service copy, FAQs and trust section after the build succeeds. Existing screenshots apply to the earlier build until the final browser run is completed.

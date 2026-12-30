"""Package reviewed source changes and local evidence; never includes environment secrets."""
from pathlib import Path
import hashlib
import json
import subprocess
import zipfile

root = Path.cwd()
out = root / 'verification/home-performance-release'
release = out / 'release'
release.mkdir(parents=True, exist_ok=True)
tracked = subprocess.check_output(['git', 'diff', '--name-only'], text=True).splitlines()
untracked = subprocess.check_output(['git', 'ls-files', '--others', '--exclude-standard'], text=True).splitlines()
scripts = {'scripts/capture-home-simplification.mjs', 'scripts/verify-home-simplification.mjs', 'scripts/build-home-simplification-preview.mjs', 'scripts/report-home-simplification.mjs', 'scripts/verify-home-profile-pricing.mjs', 'scripts/measure-home-release-performance.mjs', 'scripts/diagnose-home-release.mjs', 'scripts/prepare-service-card-images.mjs', 'scripts/verify-home-performance-release.mjs', 'scripts/build-home-performance-review.mjs', 'scripts/package-home-release.py'}
files = sorted(set(p for p in tracked + untracked if p.startswith(('src/', 'public/images/service-cards/')) or p == 'next.config.ts' or p in scripts or p in tracked and p.startswith('scripts/verify-')))
assert files and all(not p.startswith('.') and '.env' not in p for p in files)
manifest = {'baselineCommit': subprocess.check_output(['git', 'rev-parse', 'HEAD'], text=True).strip(), 'status': 'prepared locally; final owner approval required; not deployed', 'files': [{'path': p, 'bytes': (root / p).stat().st_size, 'sha256': hashlib.sha256((root / p).read_bytes()).hexdigest()} for p in files]}
(release / 'manifest.json').write_text(json.dumps(manifest, indent=2), encoding='utf-8')
patch = subprocess.check_output(['git', 'diff', '--binary', '--', *[p for p in files if p in tracked]])
(release / 'tracked-changes.patch').write_bytes(patch)
(release / 'README.md').write_text('''# Onsite IT Desk — consolidated release candidate

This archive contains the approved homepage simplification, USD 39/49/69 hourly pricing and performance refinements. It has not been pushed or deployed. Final owner approval is required.

Apply the files under source/ over a checkout of the baseline commit listed in manifest.json. The tracked-changes.patch is an alternative review artifact; do not apply it after overlaying the source files. New source and image files are supplied under source/ and are listed in the manifest. The existing local English font edit is carried unchanged.

Keep the site's existing protected environment configuration. No credentials, .env files, original engineer materials, databases or generated build output are included. No content migrations or CMS publication actions are required.

Before an approved deployment, verify every source file against its SHA-256 in manifest.json, then run npm ci, npm run build, npm run typecheck and npm run lint with the deployment environment. Use the existing hosting workflow after final approval. Never deploy the local build's intentional noindex decision as an approved production build.

Review the included report and comparison.json. Production and local use identical browser/mobile audit settings, but live HTTPS/CDN/network transport cannot be identical to loopback HTTP. Scores are lab measurements, not field Core Web Vitals.

Rollback: restore the prior approved release through the existing hosting workflow. No database changes need reversal.
''', encoding='utf-8')
archive = out / 'onsite-it-desk-consolidated-release.zip'
with zipfile.ZipFile(archive, 'w', zipfile.ZIP_DEFLATED) as z:
    for p in files:
        z.write(root / p, 'source/' + p)
    for p in release.iterdir():
        if p.is_file():
            z.write(p, p.name)
    for p in ['report.md', 'preview.html', 'final-comparison/summary.json', 'acceptance.json', 'optimized-initial-bundle.json', 'service-images.json', 'preservation.json', 'release-status.json']:
        source = out / p
        if source.exists():
            z.write(source, 'review/' + p)
    for source in (out / 'after').glob('*.png'):
        z.write(source, 'review/after/' + source.name)
    for source in (root / 'verification/home-simplification/before').glob('*.png'):
        z.write(source, 'review/before/' + source.name)
with zipfile.ZipFile(archive) as z:
    assert z.testzip() is None
    for entry in manifest['files']:
        assert hashlib.sha256(z.read('source/' + entry['path'])).hexdigest() == entry['sha256']
print(json.dumps({'archive': str(archive), 'sourceFiles': len(files), 'bytes': archive.stat().st_size, 'sha256': hashlib.sha256(archive.read_bytes()).hexdigest(), 'archiveIntegrityVerified': True}))

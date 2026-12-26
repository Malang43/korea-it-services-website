"""Package the reviewed delta and selected evidence; never include local secrets."""
from pathlib import Path
import hashlib
import json
import re
import subprocess
import zipfile

root = Path(__file__).resolve().parent.parent
output = root / 'verification/production-release'
output.mkdir(parents=True, exist_ok=True)
tracked = subprocess.check_output(['git', 'diff', '--name-only', '1c09d48'], cwd=root, text=True).splitlines()
untracked = subprocess.check_output(['git', 'ls-files', '--others', '--exclude-standard'], cwd=root, text=True).splitlines()
files = set(tracked)
for name in untracked:
    if name.startswith(('src/', 'scripts/', 'public/images/infrastructure/')) or name == 'public/images/brand/onsiteitdesk-logo-132.webp':
        files.add(name)
files.update(['ux-refinement-release-report.md', 'engineer-skills-consolidated-review.md', 'engineer-skills-consolidated-review.csv'])
gallery = root / 'verification/performance-final/review.html'
files.add(gallery.relative_to(root).as_posix())
for link in re.findall(r'(?:href|src)="([^"]+)"', gallery.read_text(encoding='utf-8')):
    if link.startswith(('http', '#', 'data:')):
        continue
    target = (gallery.parent / link).resolve()
    target.relative_to(root)
    if target.is_file():
        files.add(target.relative_to(root).as_posix())
for directory in ['verification/final-performance-comparison']:
    files.update(p.relative_to(root).as_posix() for p in (root / directory).glob('*') if p.is_file() and not p.name.startswith('trace-'))
files.update([
    'verification/performance-final/seo-preservation.json',
    'verification/performance-final/interaction-regression.json',
    'verification/performance-final/mobile/after-results.json',
    'verification/performance-final/details/webkit.json',
    'verification/ux-refinement/accessibility.json',
    'verification/ux-refinement/after-measurements.json',
    'verification/ux-refinement/profiles-en.json',
    'verification/ux-refinement/profiles-ko.json',
    'verification/ux-refinement/devices.json',
    'verification/balanced-release/seo-local.json',
])
manifest = []
for name in sorted(files):
    path = (root / name).resolve()
    path.relative_to(root)
    assert path.is_file(), name
    assert not any(part in ('.git', 'node_modules', '.next', '.netlify') or part.startswith('.env') for part in Path(name).parts), name
    data = path.read_bytes()
    manifest.append({'path': name, 'bytes': len(data), 'sha256': hashlib.sha256(data).hexdigest()})
readme = '''# Onsite IT Desk — consolidated local release candidate

This archive contains the reviewed changed/new source files and selected review evidence.
It is a delta for the existing repository at commit 1c09d48, not a complete standalone clone.
The baseline SEO, keyword mappings, pricing and Supabase configuration remain in that repository.
Do not replace environment files. No credentials, node_modules, .next output or Netlify state are included.

Read ux-refinement-release-report.md for the measured performance status and remaining limitations.
Open verification/performance-final/review.html for screenshots and raw Lighthouse reports.
Review engineer-skills-consolidated-review.md before approving any additional qualifications.

After explicit approval: apply this delta to the approved baseline, install from package-lock.json,
build with the existing secured environment, verify production indexing/context settings and run
the documented checks. Publishing and deployment are separate steps and have not been performed.

No purchase, push, deployment, database migration or production setting change occurred.
'''
receipt = {'date': '2026-12-23', 'timeZone': 'Asia/Karachi', 'baseline': subprocess.check_output(['git', 'rev-parse', '1c09d48'], cwd=root, text=True).strip(), 'buildId': (root / '.next/BUILD_ID').read_text().strip(), 'scope': 'Reviewed delta plus selected evidence; raw traces stay in the local verification folders.', 'files': manifest}
(output / 'manifest.json').write_text(json.dumps(receipt, indent=2), encoding='utf-8')
(output / 'README.md').write_text(readme, encoding='utf-8')
archive = output / 'onsite-it-desk-final-review.zip'
with zipfile.ZipFile(archive, 'w', zipfile.ZIP_DEFLATED, compresslevel=6) as bundle:
    for item in manifest:
        bundle.write(root / item['path'], item['path'])
    bundle.writestr('RELEASE-README.md', readme)
    bundle.writestr('RELEASE-MANIFEST.json', json.dumps(receipt, indent=2))
with zipfile.ZipFile(archive) as bundle:
    assert bundle.testzip() is None
checksum = hashlib.sha256(archive.read_bytes()).hexdigest()
(output / 'archive-sha256.txt').write_text(f'{checksum}  {archive.name}\n', encoding='utf-8')
print(f'Packaged {len(manifest)} reviewed files: {archive.stat().st_size:,} bytes; archive verified.')

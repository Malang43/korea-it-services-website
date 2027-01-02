"""Reproducible, editorial intent reconciliation; no search-volume estimates."""
import csv, json, hashlib, re
from pathlib import Path

root = Path(__file__).resolve().parents[1]
out = root / 'seo-audit-reports/2026-12-31'
out.mkdir(exist_ok=True)
source = root / 'seo-audit-reports/2026-12-22/keyword-matrix.csv'
existing = list(csv.DictReader(source.open(encoding='utf-8-sig')))
rows = list(csv.DictReader((out/'researched-candidates.csv').open(encoding='utf-8-sig')))
assert len(existing) == 230 and len(rows) == 280
known = {r['Keyword'].casefold(): r for r in existing}
# These are distinct task/buyer clusters, not extra pages. Synonyms, cities,
# spelling and singular/plural variations stay grouped under one owner.
families = [
 ('white-label MSP delivery', r'white.label|MSP|글로벌 MSP|협력사', 'Agreed customer ticket, reporting and privacy requirements; no staffing guarantee.'),
 ('approved device enrollment', r'Intune|Autopilot|Endpoint|endpoint|엔드포인트|장치 등록|윈도우 장치', 'Customer-managed policy and authorization; product fit confirmed, no certification claim.'),
 ('Windows staging and rollout', r'Windows|Windows|staging|provisioning|onboarding|노트북|온보딩|rollout|device deployment', 'Approved image, device count, access and validation; do not imply tenant design.'),
 ('meeting-room checks and swaps', r'AV|audiovisual|meeting room|conference|Teams Rooms|회의실|화상회의|팀즈 룸|카메라', 'Equipment/platform fit, remote lead and approved test call; no platform certification claim.'),
 ('existing cable tracing and patching', r'patch|cable tracing|labeling|port mapping|cable management|케이블|배선|패치|통합배선', 'Existing patching/migration only; new fixed construction and specialized testing require qualification review.'),
 ('authorized removal and inventory', r'decommission|de.rack|removal|처분|철거|반출|ITAD', 'Authorized shutdown, asset records and designated recipient; certified disposal is separate.'),
 ('specified replacement and verification', r'replacement|break.fix|fault|hardware repair|diagnos|교체|장애|점검|고장', 'Specified compatible parts, customer/vendor authorization and documented verification.'),
 ('rack installation work order', r'rack|랙|마운팅', 'Rack elevation, rails, weight/lift plan and approved power/patch plan.'),
 ('urgent request intake', r'urgent|emergency|after.hours|긴급', '24/7 request intake; timing and engineer availability require confirmation.'),
 ('scope-based booking', r'book|cost|비용|요청', 'Booking/quotation is a request; scope, language, timing and price confirmed separately.'),
 ('specified equipment sourcing', r'procurement|sourcing|purchasing|equipment|hardware|조달|구매', 'SKU, condition, quantity, compatibility, warranty and delivery confirmed by quotation.'),
]
decisions = []
for row in rows:
    phrase = row['keyword']; exact = known.get(phrase.casefold())
    language = 'ko' if re.search('[가-힣]', phrase) else 'en'
    owner = row['owner']
    # Keep actual exact mappings, including historic hardware/booking fragments.
    if exact:
        owner = exact['Recommended target URL'].replace('https://onsiteitdesk.com', '')
        decision, cluster, reason = 'retain-exact', exact['Cluster'], 'Preserve original mapping unchanged.'
    else:
        cluster, reason = next(((name, note) for name, pattern, note in families if re.search(pattern, phrase, re.I)), ('existing commercial service intent', 'Merge geographic, spelling and wording variants into the existing service owner.'))
        decision = 'merge-existing-intent'
        if row['category'] in ['Microsoft Endpoint Support', 'AV & Workplace Technology', 'Structured Cabling & Fiber']:
            decision = 'include-specialist-cluster'
        if 'logistics' in phrase:
            decision, reason = 'hold-separate-capability', 'Standalone logistics/import capability is unverified; delivery coordination only.'
        if row['category'] == 'Hardware Break-Fix':
            if re.search('network|스위치', phrase, re.I): owner = '/services/network-infrastructure/'
            elif re.search('desktop|PC', phrase, re.I): owner = '/services/desktop-euc-support/'
        if row['category'] == 'IT Engineer Dispatch' and re.search('book', phrase, re.I): owner = '/book-engineer/'
        if language == 'ko': owner = '/ko' + owner
    decisions.append({**row, 'language': language, 'owner': owner, 'decision': decision,
                      'semantic_cluster': cluster, 'scope_condition': reason})
assert sum(r['decision']=='retain-exact' for r in decisions) == 84
with (out/'candidate-decisions.csv').open('w',newline='',encoding='utf-8-sig') as f:
    writer=csv.DictWriter(f,fieldnames=list(decisions[0]));writer.writeheader();writer.writerows(decisions)
groups = {}
for row in decisions:
    if row['decision']=='hold-separate-capability': continue
    key=(row['owner'],row['semantic_cluster'])
    groups.setdefault(key,[]).append(row)
with (out/'semantic-cluster-strategy.csv').open('w',newline='',encoding='utf-8-sig') as f:
    writer=csv.writer(f);writer.writerow(['Localized owner','Buyer/task intent','Representative phrase','Reviewed variants','Implementation policy'])
    for (owner,cluster),variants in groups.items():
        writer.writerow([owner,cluster,variants[0]['keyword'],'; '.join(r['keyword'] for r in variants),'Use natural service/FAQ/quote copy; no duplicate page or literal keyword checklist.'])
# Preserve the 230-row strategy verbatim; publish the reviewed delta separately.
summary={'original_count':230,'original_sha256':hashlib.sha256(source.read_bytes()).hexdigest(),
 'candidates':280,'exact_overlaps':84,'non_exact_reviewed':196,
 'decisions':{d:sum(r['decision']==d for r in decisions) for d in sorted({r['decision'] for r in decisions})},
 'semantic_clusters':len(groups),
 'policy':'230 original rows unchanged. Candidate variants are grouped by buyer/task intent and localized owner; cluster count is not keyword growth or search demand. No new URLs. No keyword meta tags or hidden content.'}
(out/'keyword-reconciliation.json').write_text(json.dumps(summary,indent=2,ensure_ascii=False),encoding='utf-8')
print(json.dumps(summary,indent=2))

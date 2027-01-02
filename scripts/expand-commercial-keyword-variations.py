"""Curated buyer-query expansion; existing rows stay immutable, variants share owners."""
import csv
import hashlib
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'seo-audit-reports/2026-12-31'
ORIGINAL = ROOT / 'seo-audit-reports/2026-12-22/keyword-matrix.csv'
original = list(csv.DictReader(ORIGINAL.open(encoding='utf-8-sig')))
assert len(original) == 230
fields = list(original[0])
known = {re.sub(r'\s+', ' ', r['Keyword'].strip()).casefold(): r for r in original}
researched = {r['keyword'].casefold() for r in csv.DictReader((OUT / 'researched-candidates.csv').open(encoding='utf-8-sig'))}
groups = []


def category(name, cluster, owner, en, ko, scope):
    groups.append(dict(category=name, cluster=cluster, owner=owner, en=en, ko=ko, scope=scope))


category('Smart Hands & Remote Hands', 'hands', 'remote-smart-hands',
 ['smart hands services in South Korea', 'remote hands support services Korea', 'smart hands service provider Korea', 'remote hands engineer Seoul'],
 ['한국 스마트 핸즈 서비스', '대한민국 리모트 핸즈 지원', '서울 스마트 핸즈 서비스 업체', '부산 리모트 핸즈 엔지니어 요청'],
 'Authorized remote runbook and physical tasks; access and engineer fit confirmed. Existing service copy already covers services/support and geographic intent.')
category('Desktop & EUC Support', 'desktop', 'desktop-euc-support',
 ['IT desktop services in South Korea', 'IT desktop services Korea', 'IT desktop services Seoul', 'IT desktop services Busan',
  'desktop IT services in South Korea', 'desktop IT services Korea', 'desktop IT services Seoul',
  'deskside services South Korea', 'deskside support services Korea', 'onsite deskside support Seoul', 'deskside support Busan',
  'workplace IT services in South Korea', 'workplace IT services Korea', 'workplace IT support services Seoul',
  'enterprise desktop services South Korea', 'enterprise desktop services Korea', 'enterprise desktop services Seoul',
  'desktop IT outsourcing South Korea', 'desktop IT outsourcing Korea', 'onsite desktop IT outsourcing Seoul',
  'desktop IT service provider Korea', 'desktop support company South Korea', 'desktop support services provider Seoul',
  'L1 L2 desktop support services Korea', 'book desktop support engineer Seoul'],
 ['한국 IT 데스크톱 서비스', '대한민국 기업 데스크톱 지원 서비스', '서울 기업 PC 지원 서비스', '부산 기업 데스크톱 지원',
  '한국 데스크톱 IT 서비스', '서울 데스크톱 IT 지원', '한국 데스크사이드 지원 서비스', '서울 데스크사이드 지원', '부산 현장 PC 지원',
  '한국 업무환경 IT 지원', '서울 사무실 IT 지원 서비스', '한국 기업 데스크톱 서비스', '서울 기업 PC 현장 지원',
  '한국 데스크톱 IT 아웃소싱', '서울 기업 PC 지원 아웃소싱', '한국 기업 PC 지원 업체', '서울 데스크톱 지원 업체',
  '한국 L1 L2 데스크톱 지원', '서울 기업 PC 엔지니어 방문 요청'],
 'Project-based deskside delivery, approved device deployment and white-label MSP execution; individual L1/L2 and language fit confirmed. Full managed helpdesk, dedicated staffing and tenant ownership are not implied. Generic workplace IT belongs here; meeting-room AV belongs to AV.')
category('Data Center Support', 'datacenter', 'server-data-center',
 ['data center support services in South Korea', 'data centre support provider Korea', 'onsite data center engineers Seoul', 'data center field services Busan'],
 ['한국 데이터센터 현장 지원 서비스', '대한민국 데이터센터 기술 지원', '서울 데이터센터 지원 업체', '부산 데이터센터 엔지니어 요청'],
 'Independent physical field assistance, facility authorization and lifting review; no owned data center or colocation service. Existing DC page owns this intent.')
category('Network Infrastructure', 'network', 'network-infrastructure',
 ['network infrastructure services in South Korea', 'network support service provider Korea', 'onsite network engineer services Seoul', 'enterprise network support Busan'],
 ['한국 네트워크 인프라 지원 서비스', '대한민국 기업 네트워크 현장 지원', '서울 네트워크 지원 업체', '부산 네트워크 엔지니어 방문 요청'],
 'Authorized physical installation/replacement and connectivity checks; configuration authority stays with the agreed remote owner. Broad end-to-end solutions are not assumed.')
category('IT Field Services', 'field', 'onsite-it-field-engineering',
 ['IT field services provider in South Korea', 'IT field support services Korea', 'onsite IT service company Korea', 'IT field engineer services Busan'],
 ['한국 IT 필드 서비스 업체', '대한민국 현장 IT 기술 지원', '서울 현장 IT 서비스 회사', '부산 IT 현장 엔지니어 요청'],
 'Scope-based work orders and conditional local engineer availability; provider/company are one commercial intent, not separate landing pages.')
category('Rack & Stack', 'rack', 'server-data-center',
 ['rack and stack services in South Korea', 'rack installation support Korea', 'rack and stack service provider Seoul', 'rack installation engineers Busan'],
 ['한국 랙 앤 스택 서비스', '대한민국 서버 랙 설치 지원', '서울 랙 장착 지원 업체', '부산 서버 랙 설치 엔지니어 요청'],
 'Existing DC page owns rack work; rail, rack elevation, weight/lift and approved power/patch plan required. No separate rack or city page.')
category('IT Equipment Decommissioning', 'retirement', 'it-asset-lifecycle',
 ['IT equipment decommissioning services in South Korea', 'server decommissioning support Korea', 'IT decommissioning service provider Seoul', 'data center equipment removal Busan'],
 ['한국 IT 장비 철거 서비스', '대한민국 서버 사용 종료 지원', '서울 IT 장비 철거 업체', '부산 데이터센터 장비 반출 지원'],
 'Authorized disconnect, inventory and handover; no in-house certified wiping, recycling or disposal claim.')
category('Structured Cabling & Fiber Optics', 'cabling', 'structured-cabling-migration',
 ['structured cabling support services South Korea', 'fiber optic patching services Korea', 'cabling migration support provider Seoul', 'fiber patching engineer Busan'],
 ['한국 통합배선 지원 서비스', '대한민국 광케이블 패치 지원', '서울 케이블 이전 지원 업체', '부산 광케이블 패치 엔지니어 요청'],
 'Existing cable tracing, labels, patching and migration only. Fixed building construction, fusion splicing and certified/OTDR testing require separate verified qualifications.')
category('Hardware Break-Fix', 'hardware', 'server-data-center',
 ['hardware break fix services in South Korea', 'desktop hardware support services Korea', 'network hardware replacement provider Seoul', 'server break fix engineer Busan'],
 ['한국 하드웨어 장애 대응 서비스', '대한민국 기업 PC 하드웨어 지원', '서울 네트워크 장비 교체 업체', '부산 서버 부품 교체 엔지니어 요청'],
 'Device-specific owners: server/storage to DC, PCs to Desktop, network equipment to Network. Parts, vendor authorization and warranty confirmed; no stock/OEM guarantee.')
category('IT Engineer Dispatch', 'dispatch', 'onsite-it-field-engineering',
 ['IT engineer dispatch services in South Korea', 'onsite engineer service provider Korea', 'book an IT engineer in Seoul', 'IT engineer dispatch company Busan'],
 ['한국 IT 엔지니어 방문 서비스', '대한민국 현장 엔지니어 지원 업체', '서울 IT 엔지니어 예약 요청', '부산 IT 엔지니어 방문 업체'],
 'Commercial booking/work order, not recruitment or a staffing-agency promise. Preferred engineer, language, window and site subject to confirmation.')
category('Emergency IT Support', 'emergency', 'onsite-it-field-engineering',
 ['emergency IT support services South Korea', 'urgent onsite IT support Korea', '24/7 IT emergency request intake Seoul', 'emergency IT support provider Busan'],
 ['한국 긴급 IT 지원 서비스', '대한민국 긴급 현장 IT 지원', '서울 24시간 IT 지원 요청 접수', '부산 긴급 IT 지원 업체'],
 '24/7 request intake only; no instant dispatch, fixed arrival time or guaranteed response SLA. Existing Field page owns urgent commercial requests.')
category('IT Equipment Procurement', 'supply', 'it-equipment-supply-fiber-optics',
 ['IT equipment procurement services in South Korea', 'enterprise hardware sourcing services Korea', 'IT equipment procurement provider Seoul', 'network equipment sourcing company Busan'],
 ['한국 기업 IT 장비 조달 서비스', '대한민국 기업 하드웨어 구매 지원', '서울 IT 장비 조달 업체', '부산 네트워크 장비 구매 업체'],
 'SKU, condition, availability, supplier terms and delivery quoted individually; no authorized-reseller, inventory or standalone logistics guarantee.')
category('Microsoft Endpoint Support', 'endpoint', 'microsoft-endpoint-support',
 ['Microsoft endpoint support services South Korea', 'Intune onsite deployment support Korea', 'Windows Autopilot field service provider Seoul', 'endpoint deployment engineer Busan'],
 ['한국 Microsoft 엔드포인트 지원 서비스', '대한민국 Intune 현장 배포 지원', '서울 Windows Autopilot 현장 지원 업체', '부산 엔드포인트 배포 엔지니어 요청'],
 'Approved customer-managed Intune/Autopilot field tasks; access, licenses and product-specific engineer fit confirmed. No unrestricted tenant administration or certification claim.')
category('AV & Workplace Technology', 'workplace', 'av-workplace-technology',
 ['meeting room IT support services South Korea', 'AV workplace technology services Korea', 'onsite AV support provider Seoul', 'meeting room hardware support Busan'],
 ['한국 회의실 IT 지원 서비스', '대한민국 AV 업무공간 기술 지원', '서울 회의실 AV 지원 업체', '부산 회의실 하드웨어 지원'],
 'Meeting-room equipment checks, authorized swaps and test calls; no turnkey construction or vendor certification. Generic workplace desktop intent stays with Desktop.')
assert len(groups) == 14

review, additions, overlaps = [], [], []
seen = set(known)
for g in groups:
    for language in ['en', 'ko']:
        for phrase in g[language]:
            key = re.sub(r'\s+', ' ', phrase.strip()).casefold()
            if key in seen:
                overlaps.append(dict(keyword=phrase, category=g['category'], decision='retain-existing-exact'))
                continue
            seen.add(key)
            owner = g['owner']
            if g['category'] == 'Hardware Break-Fix':
                if re.search(r'desktop|PC', phrase, re.I): owner = 'desktop-euc-support'
                elif re.search(r'network|네트워크', phrase, re.I): owner = 'network-infrastructure'
            booking = bool(re.search(r'\bbook\b|예약', phrase, re.I))
            path = '/book-engineer/' if booking else '/services/' + owner + '/'
            path = ('/ko' if language == 'ko' else '') + path
            geography = next((place for pattern, place in [('Seoul|서울', 'Seoul'), ('Busan|부산', 'Busan')] if re.search(pattern, phrase)), 'South Korea')
            row = dict(zip(fields, [phrase, language, g['cluster'], 'commercial service enquiry', 'High', geography,
                'it-concept.kr; blueit.kr; kurotech.io; brocent.com; nexthub.me (desktop/workplace positioning, not per-query rank evidence)' if g['cluster']=='desktop' else 'Existing master portfolio audit and editorial modifier review; no new category-specific competitor rank asserted',
                'Editorial synonym/geographic variant; exact rank and volume unverified. See competitor-commercial-review.md.',
                'Unavailable - no volume-provider access', 'https://onsiteitdesk.com'+path, 'https://onsiteitdesk.com'+path,
                g['scope'], 'P1' if g['cluster']=='desktop' else 'P2']))
            additions.append(row)
            review.append(dict(keyword=phrase, language=language, category=g['category'], owner=path,
                semantic_intent='desktop field delivery' if g['cluster']=='desktop' else g['cluster']+' commercial field task',
                geography=geography, prior_research_exact=phrase.casefold() in researched, scope=g['scope']))

def write_csv(name, rows, columns):
    with (OUT/name).open('w', newline='', encoding='utf-8-sig') as f:
        writer = csv.DictWriter(f, fieldnames=columns, quoting=csv.QUOTE_ALL)
        writer.writeheader(); writer.writerows(rows)

write_csv('keyword-matrix-expanded.csv', original + additions, fields)
write_csv('commercial-keyword-additions.csv', additions, fields)
write_csv('commercial-variation-decisions.csv', review, list(review[0]))
modifiers = []
solution_examples = {
 'hands':('remote hands solutions Korea','한국 리모트 핸즈 솔루션'),
 'desktop':('desktop IT solutions South Korea','한국 데스크톱 IT 솔루션'),
 'datacenter':('data center solutions Korea','한국 데이터센터 솔루션'),
 'network':('network infrastructure solutions Korea','한국 네트워크 인프라 솔루션'),
 'field':('IT field service solutions Korea','한국 현장 IT 서비스 솔루션'),
 'rack':('rack and stack solutions Korea','한국 랙 앤 스택 솔루션'),
 'retirement':('IT decommissioning solutions Korea','한국 IT 장비 철거 솔루션'),
 'cabling':('structured cabling solutions Korea','한국 통합배선 솔루션'),
 'hardware':('hardware break fix solutions Korea','한국 하드웨어 장애 대응 솔루션'),
 'dispatch':('IT engineer staffing solutions Korea','한국 IT 엔지니어 인력 솔루션'),
 'emergency':('emergency IT solutions Korea','한국 긴급 IT 솔루션'),
 'supply':('IT equipment sourcing solutions Korea','한국 IT 장비 조달 솔루션'),
 'endpoint':('Microsoft endpoint solutions Korea','한국 Microsoft 엔드포인트 솔루션'),
 'workplace':('workplace AV solutions Korea','한국 업무공간 AV 솔루션'),
}
for g in groups:
    for modifier in ['services', 'support', 'solutions', 'provider', 'company', 'engineer', 'Korea', 'South Korea']:
        policy = ('merge-with-qualified-service-intent; do not imply full managed solutions' if modifier=='solutions' else
                  'merge-with-provider-intent; do not repeat awkward company phrases in copy' if modifier=='company' else
                  'commercial request only; exclude jobs/recruitment; skill fit confirmed' if modifier=='engineer' else
                  'same existing owner; conditional availability; no city landing pages' if modifier in ['Korea','South Korea'] else
                  'retain or add natural commercial variant under existing owner')
        en_pattern = {'services':r'services','support':r'support','provider':r'provider','company':r'company|provider','engineer':r'engineer','Korea':r'(?<!South )Korea','South Korea':r'South Korea','solutions':r'services|support'}[modifier]
        ko_pattern = {'services':'서비스','support':'지원','provider':'업체','company':'회사|업체','engineer':'엔지니어','Korea':'한국','South Korea':'대한민국','solutions':'서비스|지원'}[modifier]
        english = next((p for p in g['en'] if re.search(en_pattern,p,re.I)), g['en'][0])
        korean = next((p for p in g['ko'] if re.search(ko_pattern,p)), g['ko'][0])
        if modifier=='solutions':
            english, korean = solution_examples[g['cluster']]
            if g['cluster']=='dispatch': policy = 'hold staffing-solutions intent; do not imply recruitment or guaranteed personnel supply'
        if modifier=='engineer' and g['cluster']=='supply':
            policy = 'do-not-add procurement-engineer phrase; installation engineering is a separate scoped quotation'
            english, korean = 'equipment sourcing enquiry; installation scope separate', '장비 조달 문의; 설치 기술지원 별도 검토'
        modifiers.append(dict(category=g['category'], modifier=modifier, decision=policy,
            english_example=english, korean_example=korean,
            owner='/services/'+g['owner']+'/', scope=g['scope']))
write_csv('commercial-modifier-review.csv', modifiers, list(modifiers[0]))
assert len(modifiers) == 112
expanded = list(csv.DictReader((OUT/'keyword-matrix-expanded.csv').open(encoding='utf-8-sig')))
assert expanded[:230] == original
assert len({r['Keyword'].casefold() for r in expanded}) == len(expanded)
public_urls = set(re.findall(r'<loc>(.*?)</loc>', (ROOT/'verification/master-seo-2026-12-31/sources/public-sitemap.xml').read_text(encoding='utf-8')))
assert all(r['Recommended target URL'] in public_urls for r in additions)
summary = dict(original_rows=230, original_sha256=hashlib.sha256(ORIGINAL.read_bytes()).hexdigest(),
    new_rows=len(additions), expanded_rows=len(expanded), existing_exact_variants=len(overlaps),
    categories=14, modifier_reviews=112, languages=['en','ko'],
    desktop_new_rows=sum(r['Cluster']=='desktop' for r in additions), new_public_routes=0,
    prior_research_reused=sum(r['prior_research_exact'] for r in review),
    grouped_intent_owners=len({(r['owner'],r['semantic_intent']) for r in review}),
    category_owners=[dict(category=g['category'],owner='/services/'+g['owner']+'/',scope=g['scope']) for g in groups],
    policy='Original 230 rows retained verbatim as values and original file unchanged. Curated query variants share existing localized owners, not new pages. Matrix rows are query coverage, not search demand or separate semantic targets. Services/support/provider/company aliases merge; broad solutions are qualified; engineer queries are commercial, not recruiting.')
(OUT/'commercial-variation-summary.json').write_text(json.dumps(summary, ensure_ascii=False, indent=2)+'\n', encoding='utf-8')
print(json.dumps(summary, ensure_ascii=False, indent=2))

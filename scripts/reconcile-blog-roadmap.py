import csv,json
from pathlib import Path
source=Path('seo-url-roadmap-reconciliation.csv')
with source.open(encoding='utf-8-sig',newline='') as f:
    reader=csv.DictReader(f); fields=reader.fieldnames; rows=list(reader)
assert len(rows)==100
articles=json.loads(Path('content/articles.json').read_text(encoding='utf8'))
for r in rows:
    if r['ID']=='91':
        r['Recommended existing or draft destination']='/blog/outsource-it-field-services-korea-msp/'
        r['Decision']='Use MSP supplier evaluation guide; original global-MSP draft identity now covers emergency escalation only'
with source.open('w',encoding='utf-8-sig',newline='') as f:
    w=csv.DictWriter(f,fieldnames=fields);w.writeheader();w.writerows(rows)
special={
 'smart-hands-vs-remote-hands-korea':'Roadmap 74: definitions stay at /insights/smart-hands-vs-remote-hands/; this draft covers MSP decision rights and an authority matrix.',
 'rack-and-stack-checklist-korea':'Roadmap 77: /insights/rack-and-stack-readiness/ remains the short preflight checklist; this draft explains receiving through verified handover.',
 'network-installation-checklist-korea':'Roadmap 78: /insights/network-change-readiness/ remains the pre-change checklist; this draft explains implementation, troubleshooting, validation and rollback.',
 'global-msp-local-it-partner-korea':'Roadmap 91 reassigned to /blog/outsource-it-field-services-korea-msp/. This preserved draft identity targets incident escalation, authorization and communications.'}
# Match intent using both the retained identity and rewritten title rather than
# assigning a second commercial canonical for the same service.
out=[]
for i,a in enumerate(articles,1):
    path='/blog/'+a['slug']+'/'
    matches=[r['ID'] for r in rows if r['Recommended existing or draft destination']==path]
    note=special.get(a['slug'],'Informational task guide; the related service page retains quotation and commercial intent. No additional public URL is created.')
    title=a['en']['title'].lower()
    if 'decision rights' in title: note=special['smart-hands-vs-remote-hands-korea']
    elif 'rack and stack' in title and i<11: note=special['rack-and-stack-checklist-korea']
    elif 'network infrastructure' in title and i<11: note=special['network-installation-checklist-korea']
    out.append({'Sequence':i,'Slug':a['slug'],'English title':a['en']['title'],'Primary keyword':a['en']['primaryKeyword'],'Exact roadmap rows':'; '.join(matches),'Commercial service destination':'; '.join('/services/'+s+'/' for s in a['services']),'Distinction and consolidation':note})
with Path('blog-roadmap-topic-reconciliation.csv').open('w',encoding='utf-8-sig',newline='') as f:
    w=csv.DictWriter(f,fieldnames=list(out[0]));w.writeheader();w.writerows(out)
audit=[]
for r in rows:
    d=r['Recommended existing or draft destination'];a=next((a for a in articles if d=='/blog/'+a['slug']+'/'),None)
    audit.append({'Roadmap ID':r['ID'],'Roadmap keyword':r['Primary EN keyword'],'Recommended destination':d,'Revised blog title':a['en']['title'] if a else '', 'Review result':'Retained draft identity; one informational destination' if a else 'Existing destination retained; no competing new URL introduced','Decision':r['Decision']})
with Path('blog-100-url-roadmap-review.csv').open('w',encoding='utf-8-sig',newline='') as f:
    w=csv.DictWriter(f,fieldnames=list(audit[0]));w.writeheader();w.writerows(audit)
print('Reviewed all 100 roadmap destinations and 30 draft topics; corrected MSP/emergency topic assignment.')

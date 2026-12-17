import fs from 'node:fs';
// UTF-8 source file avoids Windows PowerShell pipeline code-page conversion.
const korean=[
 ['한국 IT 엔지니어 예약',['현장 엔지니어 예약','한국 IT 현장 지원'],'완료 기록 확인','인수인계에 필요한 작업 시간, 시험 결과와 식별 정보를 가린 사진을 합의하세요. 미해결 장애를 완료 처리하지 말고 남은 항목의 담당자와 다음 조치를 기록합니다.'],
 ['한국 현장 IT 지원 비용',['IT 엔지니어 시간당 요금','L2 엔지니어 비용'],'인건비와 최종 견적 구분','제안된 하루 8시간 기준으로 L2 엔지니어 1인의 하루 인건비는 미화 472달러, 2인의 이틀 인건비는 1,888달러입니다. 이는 계획용 예시이며 승인된 고정 패키지가 아닙니다. 추가 시간과 합의된 경비에 따라 최종 견적이 달라집니다.'],
 ['한국 스마트 핸즈',['리모트 핸즈','데이터센터 현장 지원'],'중단 조건 합의','현장 장비, 배선 또는 안전 조건이 승인된 작업 절차와 다르면 리모트 핸즈 작업을 중단해야 합니다. 현장 엔지니어가 계속 진행하기 전에 원격 기술 책임자가 차이를 검토해야 합니다.'],
 ['한국 현지 IT 파트너',['MSP 현장 지원','IT 출동 협력'],'출동 전 서비스 책임 합의','추가 시간을 승인할 사람, 최종 고객과 소통할 사람, 완료 증빙을 인수할 사람을 정하세요. 협력 현장 방문만으로 MSP의 고객 SLA가 이전되거나 상시 응답 시간이 보장되지는 않습니다.'],
 ['L1 L2 L3 IT 지원 엔지니어',['IT 엔지니어 등급','IT 지원 기술'],'등급과 실제 작업 연결','업무에 필요한 구체적인 기술과 에스컬레이션 담당자를 확인하세요. 등급 명칭은 관리자 권한 부여, 특정 제품 자격 인증 또는 고객의 변경 승인을 대신하지 않습니다.'],
 ['서울 영어 지원 IT 엔지니어',['영어 IT 지원','서울 현장 지원'],'이중 언어 인수인계 준비','현장 출입, 원격 문제 점검과 완료 보고에 사용할 언어를 합의하세요. 공개된 지원 언어는 통역 서비스나 요청 시간의 가용성을 보장하지 않습니다.'],
 ['한국 랙 앤 스택',['서버 랙 설치','데이터센터 장비 설치'],'장착과 전원 작업 구분','레일 키트, 장비 운반 조건과 전원 연결 권한자를 확인하세요. 원격 완료 검증에는 합의된 장비 표시등과 관리 연결 확인을 포함하고 애플리케이션 복구는 지정된 시스템 담당자가 맡습니다.'],
 ['한국 IT 장비 조달',['한국 IT 장비 배송','광 자재 공급'],'주문 전 대체품 승인','커넥터가 같다는 이유만으로 호환성이 보장되지는 않습니다. 대체품 승인 전에 장비 문서에서 광 파장, 지원 트랜시버 모델, 케이블 종류와 제조사 지원 조건을 확인하세요.'],
];
const file='content/articles.json',articles=JSON.parse(fs.readFileSync(file,'utf8'));
if(articles.length!==8||articles.some(a=>a.status!=='draft'))throw new Error('Repair is limited to the eight unapproved source drafts');
articles.forEach((a,i)=>{
 const [primaryKeyword,secondaryKeywords,heading,paragraph]=korean[i];
 a.ko.primaryKeyword=primaryKeyword;a.ko.secondaryKeywords=secondaryKeywords;
 const last=a.ko.sections.at(-1);
 if(last.heading.includes('??')||last.heading===heading)a.ko.sections[a.ko.sections.length-1]={heading,paragraphs:[paragraph]};
 else throw new Error('Unexpected editorial section; refusing to replace it');
});
fs.writeFileSync(file,JSON.stringify(articles,null,2)+'\n');
const baseline='ai-recommendation-baseline.csv';
let csv=fs.readFileSync(baseline,'utf8');
const lines=csv.split(/\r?\n/);let index=0;
const prompts=['한국에서 기업 현장 IT 엔지니어를 예약할 수 있는 업체를 찾아 주세요.','한국 데이터센터 스마트 핸즈 지원 업체를 비교해 주세요.'];
for(let i=1;i<lines.length;i++)if(/^(ChatGPT|Claude|Gemini),ko,/.test(lines[i])){
 const parts=lines[i].split(',');parts[2]=prompts[index++%2];lines[i]=parts.join(',');
}
fs.writeFileSync(baseline,lines.join('\n'));
console.log('Restored UTF-8 Korean keywords and eight distinct technical sections plus actual-product baseline prompts. Drafts remain unapproved.');

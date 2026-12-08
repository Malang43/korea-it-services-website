import { siteConfig,companyText } from "@/lib/site-config";
import Link from "next/link";
import { SiteShell } from "@/components/layout/site-shell";
import { Container } from "@/components/ui/container";
import { BlueprintCorners } from "@/components/ui/blueprint-corners";
import { BlueprintLink } from "@/components/ui/reference-ui";
import { KoreanGallery,KoreanCTA } from "@/components/ui/korean-ui";
import { WorldMap } from "@/components/sections/world-map";
import { koreanPages } from "@/content/korean";
import { koreanPhotos } from "@/content/korean-work";
const services=[
 {slug:"field-services",title:"현장 기술지원 & 스마트핸즈",description:"랙 설치, 스위치·방화벽 교체, 케이블링, 장비 롤아웃, 데이터센터 리모트핸즈. 원격 엔지니어와 현장 작업을 연결합니다.",points:["긴급·예약 출동 조건 협의","서면 작업 범위와 견적","협력업체 등록 요건 확인"],link:"작업 범위 · 대응 시간"},
 {slug:"gpu-data-center-deployment",title:"데이터센터 · GPU 구축",description:"다수 랙 구축의 현장 작업: 랙 반입·배치, 스위치 장착, 트랜시버·광케이블 패칭. 현장 책임자와 보고 방식을 함께 정합니다.",points:["구축 규모에 따른 인력 협의","일일 보고 범위 확인","확정 범위 또는 인력 단위 견적"],link:"작업 범위 · 진행 방식"},
 {slug:"korea-it-desk",title:"코리아 IT 데스크",description:"현지 IT 담당자가 없는 외국계 사무실을 위한 정기 지원: 입퇴사 장비, 네트워크, 한국 업체 응대의 범위를 협의합니다.",points:["사무실 규모별 참고 플랜","정기 방문·원격 지원 협의","한국 업체 응대 범위 확인"],link:"플랜 보기"},
 {slug:"decommissioning",title:"장비 철거 및 IT 자산 처분(ITAD)",description:"서버·랙·네트워크 장비 정리: 전원 차단과 랙 철거, 데이터 처리와 재활용 인계 절차를 자산별로 확인합니다.",points:["드라이브별 처리 기준 합의","처리업체 허가·증빙 확인","자산 목록에 따른 견적"],link:"작업 범위 · 비용 안내"},
];
const benefits=[
 ["계약 조건을 명확하게","사업자등록, 세무·청구 정보는 확인 중입니다. 작업 범위와 결제 조건을 서면으로 합의한 후 진행해야 합니다."],
 ["보고는 영어로, 현장은 한국어로","티켓·통화·완료 보고서와 건물 관리실, 통신사, 하드웨어 업체 응대에 필요한 언어와 소통 방식을 정합니다."],
 ["작업 규모에 맞춘 팀","출동 한 건부터 구축 프로젝트까지 필요한 기술과 인원을 협의합니다. 인력 수, 자격과 가용 여부는 사전 확인이 필요합니다."],
 ["모든 작업에 증빙","사진, 시리얼 번호, 라벨과 보고서의 항목을 작업 지시서에 정해 원격 팀이 현장 상태를 확인할 수 있도록 합니다."],
];
const steps=[
 ["작업 요청","문의할 현장, 일정과 완료 기준을 정리합니다. 접수된 요청은 담당자가 검토하며 일정과 작업 범위는 별도로 확인합니다."],
 ["범위·견적 협의","작업 범위, 요금, 출장비와 대응 시간을 확인합니다. 필요한 등록 서류도 함께 검토합니다."],
 ["현장 투입","합의된 일정과 출입 조건을 확인하고 원격 엔지니어와 진행 상황을 공유하는 방식을 정합니다."],
 ["완료 보고 & 청구","사진·시리얼·메모의 전달 기한, 인수인계와 청구·결제 조건을 사전에 협의합니다."],
];
export function KoreanHomepage(){return <SiteShell locale="ko" currentSlug=""><div className="english-home korean-home">
 <section className="home-hero" aria-labelledby="home-title"><span className="home-outline-word" aria-hidden="true">KURO</span><Container className="home-hero-grid"><div><p className="eyebrow">대한민국 서울</p><h1 id="home-title"><span className="text-brand">한국</span> 현장에 필요한 엔지니어, 바로 여기 있습니다.</h1><p className="home-lead">{koreanPages[""].lead}</p><div className="home-hero-actions"><BlueprintLink href="/ko/contact/">견적 요청</BlueprintLink><a className="btn-outline-light blueprint" href="#services"><BlueprintCorners/>서비스 보기</a></div></div><dl className="home-facts blueprint"><BlueprintCorners/>{[["서비스 지역",siteConfig.coverage.ko || "서울 · 경기 · 인천 및 전국 요청 검토. 현장별 출동 가능 여부 확인 필요."],["대응",siteConfig.commitments.emergency.ko || "예약·긴급 출동과 계약형 지원은 가용 인력과 현장 요건 확인 후 협의."],["청구",siteConfig.paymentTerms.ko || "세무·청구 통화 및 결제 조건 확인 중."],["착수",siteConfig.commitments.start.ko || "일정, 출입 요건과 인력 확인 후 확정."]].map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></Container></section>
 <div className="home-trust"><Container><ul>{["사업자 정보 확인 중","작업별 서면 견적 협의","영어 · 한국어 소통","현장 요건 사전 확인","원격 팀과 작업 조율","완료 증빙 항목 협의"].map(x=><li key={x}>{x}</li>)}</ul></Container></div>
 <section id="services" className="home-section bg-paper" aria-labelledby="services-title"><Container><div className="home-section-heading"><p className="eyebrow">서비스</p><h2 id="services-title" className="mt-2">네 가지 협업 방식</h2></div><div className="home-services">{services.map(s=><article className="home-service-card blueprint" key={s.slug}><BlueprintCorners/><h3><Link href={`/ko/${s.slug}/`}>{s.title}</Link></h3><p>{s.description}</p><ul>{s.points.map(x=><li key={x}>{x}</li>)}</ul><Link className="home-text-link" href={`/ko/${s.slug}/`}>{s.link} →</Link></article>)}</div><p className="home-also">그 밖에: <Link href="/ko/vendors/">글로벌 IT 벤더·MSP 협력 안내</Link></p></Container></section>
 <section className="home-worldwide" aria-labelledby="worldwide-title"><Container><div className="home-section-heading"><p className="eyebrow">전 세계에서 한국으로</p><h2 id="worldwide-title" className="mt-2">귀사 팀은 어디에 있어도 됩니다.<br/>저희는 한국 현장에 있습니다.</h2></div><p className="home-worldwide-copy">전 세계 서비스 데스크와 프로젝트 팀의 작업 지시, 현장 출입 요건과 인수인계를 하나의 작업 범위로 정리합니다. 실제 투입 일정과 보고 기한은 별도 협의가 필요합니다.</p><WorldMap locale="ko"/><dl className="home-metrics blueprint"><BlueprintCorners/>{[[siteConfig.statistics.engineers.ko || "확인 중","현장 인력 규모"],[siteConfig.statistics.response.ko || "협의","긴급 대응 시간"],[siteConfig.statistics.contract.ko || "협의","계약형 지원 조건"],[siteConfig.statistics.quote.ko || "요청별","견적·가용 여부 확인"]].map(([v,k])=><div key={k}><dt>{v}</dt><dd>{k}</dd></div>)}</dl></Container></section>
 <section className="home-section bg-white" aria-labelledby="field-title"><Container><div className="home-section-heading"><p className="eyebrow">현장에서</p><h2 id="field-title" className="mt-2">실제 작업, 완료 시점에 촬영한 사진</h2></div><div className="ko-home-gallery"><KoreanGallery photos={[koreanPhotos.cabling,koreanPhotos.switch,koreanPhotos.equipment]}/></div><p className="home-case-link"><Link className="home-text-link" href="/ko/work/">수행 사례 보기 →</Link></p></Container></section>
 <section className="home-section bg-paper" aria-labelledby="benefits-title"><Container><div className="home-section-heading"><h2 id="benefits-title">{companyText("\uae00\ub85c\ubc8c \ud300\uc774 \ucfe0\ub85c\ud14c\ud06c\ub97c \uc120\ud0dd\ud558\ub294 \uc774\uc720","ko")}</h2></div><div className="home-benefits">{benefits.map(([title,text])=><div key={title}><h3>{title}</h3><p>{text}</p></div>)}</div></Container></section>
 <section className="home-section bg-white" aria-labelledby="process-title"><Container><div className="home-section-heading"><h2 id="process-title">진행 방식</h2></div><ol className="home-process">{steps.map(([title,text],i)=><li className="blueprint" key={title}><BlueprintCorners/><span className="home-step-number" aria-hidden="true">0{i+1}</span><h3>{title}</h3><p>{text}</p></li>)}</ol></Container></section>
 <KoreanCTA title="이번 주 한국 현장 인력이 필요하신가요?"/>
 </div></SiteShell>;}

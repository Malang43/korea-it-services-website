"use client";

import { useId, useState } from "react";
import type { Locale } from "@/types/site";
import {GeographicMap} from "./geographic-map";
import {useMemo} from 'react';
import type {CoverageEngineer} from './korea-coverage';
import { regions } from "@/lib/coverage";
export { regions } from "@/lib/coverage";

export function KoreaCoverageClient({ locale,engineers }: { locale: Locale;engineers:readonly CoverageEngineer[] }) {
  const cities=useMemo(()=>[...new Set(engineers.flatMap(e=>e.regions))],[engineers]),confirmedCities=new Set(cities);
  const ko = locale === "ko", titleId = useId();
  const [selected, setSelected] = useState("Seoul");
  const name = regions.find(r => r[0] === selected)?.[ko ? 1 : 0] || selected;

  return <section id="coverage" className="kt-section kt-coverage-section" aria-labelledby={titleId}>
    <div className="kt-container kt-coverage">
      <div className="kt-korea-map">
        <div className="kt-map-caption"><span>{ko ? "대한민국" : "REPUBLIC OF KOREA"}</span><span>{ko ? "전국 프로젝트 요청" : "NATIONWIDE PROJECT REQUESTS"}</span></div>
        <GeographicMap confirmedCities={cities} locale={locale} selected={selected} onSelect={setSelected}/>
        <p className="coverage-legend"><span>● {ko?'공개 프로필에 확인된 도시':'Confirmed profile cities'}</span><span>◇ {ko?'엔지니어 가용 여부 확인 필요':'Subject to engineer availability'}</span></p>

      </div>
      <div className="kt-coverage-copy"><span className="kt-eyebrow">{ko ? "대한민국 전국 서비스 요청" : "LOCAL ENGINEERING. NATIONWIDE POSSIBILITIES."}</span>
        <h2 id={titleId}>{ko ? "한국 전역의 현장 IT 지원" : "Nationwide Onsite IT Support Across Korea"}</h2>
        <p>{ko ? "현장 IT 엔지니어링, 네트워크, 서버, 엔드포인트 및 원격 지원 요청을 전국에서 검토합니다. 지역을 선택해 프로젝트를 준비하세요." : "From enterprise workplaces to data-center environments, we review onsite and remote IT support requests throughout South Korea. Select a region to plan your engagement."}</p>
        <div className="kt-region-list" role="group" aria-label={ko?"서비스 요청 지역":"Service request regions"}>{regions.map(r=><button type="button" key={r[0]} aria-pressed={selected===r[0]} onClick={()=>setSelected(r[0])}>{r[ko?1:0]}</button>)}</div>
        <div className="kt-region-detail" aria-live="polite" aria-atomic="true"><span className="kt-eyebrow">{ko?"선택한 요청 지역":"YOUR REQUEST LOCATION"}</span><h3>{name}</h3>
          <p className="coverage-status">{confirmedCities.has(selected)?(ko?'공개 엔지니어 프로필에 확인된 서비스 도시입니다. 실제 배정과 일정은 별도 확인합니다.':'This service area is confirmed in published engineer profiles. Assignment and scheduling still require confirmation.'):(ko?'현장 위치와 엔지니어 가용 여부에 따라 지원 가능 여부를 확인합니다.':'Coverage is reviewed for the site location and engineer availability.')}</p>
          <p>{selected==="Gyeonggi-do" ? (ko?"경기도 내 실제 현장 주소와 작업 일정을 알려주세요. 지도는 지역 안내를 위해 수원 위치를 강조합니다.":"Share the actual site address and work window within Gyeonggi-do. The map highlights Suwon as a provincial reference.") : (ko?`${name} 지역의 현장 또는 원격 지원 범위를 함께 검토합니다. 장비 정보, 현장 주소, 출입 조건과 작업 일정을 준비해 주세요.`:`Discuss onsite or remote support requirements for ${name}. Prepare your equipment details, site address, access requirements and work window.`)}</p>
          <ul className="geo-engineers">{engineers.filter(e=>e.regions.includes(selected)).map(e=><li key={e.id}><a href={`${ko?'/ko':''}/engineers/${e.id}/`}>{e.displayName} | {ko?e.titleKo||e.title:e.title}</a></li>)}</ul>
          <a className="kt-text-link" href={ko?'/ko/book-engineer/':'/book-engineer/'}>{ko?'엔지니어 예약':'Book an engineer'}</a>{' | '}
          <a className="kt-text-link" href={ko?'/ko/service-areas/':'/service-areas/'}>{ko?'지역 서비스 안내':'Regional coverage details'}</a>

          <a className="kt-text-link" href={ko?"/ko/contact/":"/contact/"}>{ko?"이 지역 프로젝트 견적 준비":"Prepare a project quotation"}</a>
        </div>
        <p className="kt-coverage-caveat">{ko ? "서비스 가능 여부, 일정 및 출장비는 프로젝트별 확인이 필요합니다. 지도는 사무소, 상주 엔지니어 또는 응답 시간 보장을 의미하지 않습니다." : "Every request is subject to availability, scheduling and travel confirmation. Map locations do not represent offices, stationed engineers or guaranteed response times."}</p>
      </div>
    </div>
  </section>;
}

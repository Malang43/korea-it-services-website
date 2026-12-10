"use client";

import { useId, useState } from "react";
import type { Locale } from "@/types/site";
import cities from "@/data/korea-cities.json";
import { regions } from "@/lib/coverage";
export { regions } from "@/lib/coverage";

type City = keyof typeof cities;
// Labels are displaced for legibility; leaders preserve projected marker locations.
const labels: Record<City, [number, number, "start" | "end"]> = {
  Seoul: [80,100,"end"], Incheon: [80,140,"end"], Suwon: [80,180,"end"],
  Sejong: [80,235,"end"], Daejeon: [80,275,"end"], Gwangju: [80,375,"end"],
  Daegu: [435,300,"start"], Ulsan: [435,345,"start"], Busan: [435,390,"start"], Jeju: [260,550,"start"],
};
export function KoreaCoverage({ locale }: { locale: Locale }) {
  const ko = locale === "ko", titleId = useId();
  const [selected, setSelected] = useState("Seoul");
  const name = regions.find(r => r[0] === selected)?.[ko ? 1 : 0] || selected;
  const activeCity = selected === "Gyeonggi-do" ? "Suwon" : selected;
  return <section id="coverage" className="kt-section kt-coverage-section" aria-labelledby={titleId}>
    <div className="kt-container kt-coverage">
      <div className="kt-korea-map">
        <div className="kt-map-caption"><span>{ko ? "대한민국" : "REPUBLIC OF KOREA"}</span><span>{ko ? "전국 프로젝트 요청" : "NATIONWIDE PROJECT REQUESTS"}</span></div>
        <svg viewBox="0 0 520 600" role="group" aria-label={ko ? "대한민국 지역 선택 지도" : "South Korea region selection map"}>
          <image href="/images/korea-coast.svg" width="520" height="600" />
          {(Object.entries(cities) as [City, typeof cities.Seoul][]).map(([city, data]) => {
            const [x,y] = data.point, [lx,ly,anchor] = labels[city], label = regions.find(r=>r[0]===city)?.[ko?1:0] || city;
            const active = activeCity === city;
            return <g key={city} className={`kt-city ${active ? "is-selected" : ""}`} role="button" tabIndex={0} aria-label={`${label}: ${ko ? "지원 요청 정보" : "view support request information"}`} aria-pressed={active} onClick={()=>setSelected(city)} onKeyDown={e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();setSelected(city);}}}>
              <title>{label}</title><path d={`M${x},${y} L${anchor==="end"?lx+14:lx-14},${ly-5} L${lx},${ly-5}`} />
              <circle className="kt-city-target" cx={x} cy={y} r="13" />
              <circle className="kt-city-halo" cx={x} cy={y} r={active?10:7} />
              <circle className="kt-city-dot" cx={x} cy={y} r={active?4.5:3.5} />
              <text x={lx} y={ly} textAnchor={anchor}>{label}</text>
            </g>;
          })}
        </svg>
        <p className="kt-map-source">{ko ? "Natural Earth 지리 데이터 · 실제 위치 기반 표시" : "Natural Earth geography · Markers use sourced coordinates"}</p>
      </div>
      <div className="kt-coverage-copy"><span className="kt-eyebrow">{ko ? "대한민국 전국 서비스 요청" : "LOCAL ENGINEERING. NATIONWIDE POSSIBILITIES."}</span>
        <h2 id={titleId}>{ko ? "한국 전역의 현장 IT 지원" : "Nationwide Onsite IT Support Across Korea"}</h2>
        <p>{ko ? "현장 IT 엔지니어링, 네트워크, 서버, 엔드포인트 및 원격 지원 요청을 전국에서 검토합니다. 지역을 선택해 프로젝트를 준비하세요." : "From enterprise workplaces to data-center environments, we review onsite and remote IT support requests throughout South Korea. Select a region to plan your engagement."}</p>
        <div className="kt-region-list" role="group" aria-label={ko?"서비스 요청 지역":"Service request regions"}>{regions.map(r=><button type="button" key={r[0]} aria-pressed={selected===r[0]} onClick={()=>setSelected(r[0])}>{r[ko?1:0]}</button>)}</div>
        <div className="kt-region-detail" aria-live="polite" aria-atomic="true"><span className="kt-eyebrow">{ko?"선택한 요청 지역":"YOUR REQUEST LOCATION"}</span><h3>{name}</h3>
          <p>{selected==="Gyeonggi-do" ? (ko?"경기도 내 실제 현장 주소와 작업 일정을 알려주세요. 지도는 지역 안내를 위해 수원 위치를 강조합니다.":"Share the actual site address and work window within Gyeonggi-do. The map highlights Suwon as a provincial reference.") : (ko?`${name} 지역의 현장 또는 원격 지원 범위를 함께 검토합니다. 장비 정보, 현장 주소, 출입 조건과 작업 일정을 준비해 주세요.`:`Discuss onsite or remote support requirements for ${name}. Prepare your equipment details, site address, access requirements and work window.`)}</p>
          <a className="kt-text-link" href={ko?"/ko/contact/":"/contact/"}>{ko?"이 지역 프로젝트 견적 준비":"Prepare a project quotation"}</a>
        </div>
        <p className="kt-coverage-caveat">{ko ? "서비스 가능 여부, 일정 및 출장비는 프로젝트별 확인이 필요합니다. 지도는 사무소, 상주 엔지니어 또는 응답 시간 보장을 의미하지 않습니다." : "Every request is subject to availability, scheduling and travel confirmation. Map locations do not represent offices, stationed engineers or guaranteed response times."}</p>
      </div>
    </div>
  </section>;
}

import type { Locale } from "@/types/site";

export const regions = [
  ["Seoul", "서울"], ["Incheon", "인천"], ["Gyeonggi-do", "경기도"], ["Suwon", "수원"],
  ["Daejeon", "대전"], ["Daegu", "대구"], ["Busan", "부산"], ["Ulsan", "울산"],
  ["Gwangju", "광주"], ["Jeju", "제주"], ["Other South Korean regions", "기타 국내 지역"],
] as const;

export function KoreaCoverage({ locale }: { locale: Locale }) {
  const ko = locale === "ko";
  return <section className="kt-section kt-soft" aria-labelledby="coverage-title">
    <div className="kt-container kt-coverage">
      <div className="kt-korea-map">
        <svg viewBox="0 0 260 330" role="img" aria-labelledby="korea-map-title">
          <title id="korea-map-title">{ko ? "대한민국 서비스 요청 지역 개략도" : "Schematic of South Korea service request regions"}</title>
          <path d="M130 20 153 48 176 63 183 98 204 126 209 166 230 199 211 224 183 236 169 265 140 273 119 288 100 270 79 279 61 255 54 226 70 205 65 182 83 158 76 135 94 113 88 90 111 69 105 46Z" fill="#dbeafe" stroke="#2563eb" strokeWidth="2" />
          <g fill="#1263d6"><circle cx="109" cy="91" r="5"/><circle cx="91" cy="100" r="4"/><circle cx="118" cy="115" r="4"/><circle cx="133" cy="170" r="4"/><circle cx="179" cy="196" r="4"/><circle cx="196" cy="233" r="4"/><circle cx="212" cy="211" r="4"/><circle cx="96" cy="235" r="4"/><ellipse cx="82" cy="312" rx="19" ry="7"/></g>
          <g fill="#17365d" fontSize="12"><text x="119" y="88">{ko ? "서울 / 수도권" : "Seoul / Capital area"}</text><text x="143" y="163">{ko ? "대전" : "Daejeon"}</text><text x="147" y="190">{ko ? "대구" : "Daegu"}</text><text x="170" y="254">{ko ? "부산 / 울산" : "Busan / Ulsan"}</text><text x="43" y="231">{ko ? "광주" : "Gwangju"}</text><text x="111" y="317">{ko ? "제주" : "Jeju"}</text></g>
        </svg>
        <small>{ko ? "개략도 · 축척 및 경계는 실제와 다름" : "Schematic · Not to scale or a boundary reference"}</small>
      </div>
      <div><span className="kt-eyebrow">{ko ? "대한민국 전국 서비스 요청" : "NATIONWIDE SOUTH KOREA REQUESTS"}</span>
        <h2 id="coverage-title">{ko ? "전국 현장의 IT 지원을 함께 계획합니다." : "Plan IT support wherever your project takes you."}</h2>
        <p>{ko ? "현장 IT 엔지니어링, 네트워크, 서버, 엔드포인트 및 원격 지원 요청을 전국에서 검토합니다." : "We review onsite engineering, network, server, endpoint and remote support requests throughout South Korea."}</p>
        <ul className="kt-region-list">{regions.map(r => <li key={r[0]}>{r[ko ? 1 : 0]}</li>)}</ul>
        <p>{ko ? "서비스 가능 여부, 출장비 및 일정은 프로젝트별 확인이 필요합니다. 표기 지역의 사무소, 상주 엔지니어 또는 응답 시간 보장을 의미하지 않습니다." : "Availability, travel expenses and scheduling are subject to project confirmation. Listed regions do not imply offices, permanently stationed engineers or guaranteed response times."}</p>
      </div>
    </div>
  </section>;
}

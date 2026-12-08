import type { Locale } from "@/types/site";
import { requestServices } from "@/lib/request-validation";
const koreanServices = [
  "네트워크 스마트 핸즈",
  "랙 설치",
  "데스크톱 지원",
  "데이터센터 지원",
  "네트워크 설치",
  "하드웨어 교체",
  "서버 지원",
  "구조화 배선",
  "엔드포인트 관리",
  "기타 기업 IT 서비스",
];

export function BookingSearch({ locale }: { locale: Locale }) {
  const ko = locale === "ko";
  return (
    <form className="oit-search" action={`${ko ? "/ko" : ""}/book-engineer/`}>
      <p>
        {ko
          ? "한국 현장 엔지니어 요청 · 수동 확인 필요"
          : "Request onsite engineers in South Korea · Manually confirmed"}
      </p>
      <div className="oit-search-grid">
        <label>
          {ko ? "도시 / 지역" : "City / region"}
          <input name="city" required maxLength={120} placeholder="Seoul" />
        </label>
        <label>
          {ko ? "서비스" : "Service"}
          <select name="service">
            {requestServices.map((s, i) => (
              <option key={s} value={s}>
                {ko ? koreanServices[i] : s}
              </option>
            ))}
          </select>
        </label>
        <label>
          {ko ? "날짜" : "Date"}
          <input name="date" type="date" required />
        </label>
        <label>
          {ko ? "시작 시간 (한국)" : "Start time (Korea)"}
          <input name="time" type="time" required />
        </label>
        <label>
          {ko ? "작업 시간" : "Hours"}
          <input
            name="duration"
            type="number"
            min="1"
            max="720"
            defaultValue="4"
          />
        </label>
        <label>
          {ko ? "엔지니어 수" : "Engineers"}
          <input
            name="engineers"
            type="number"
            min="1"
            max="50"
            defaultValue="1"
          />
        </label>
      </div>
      <button className="kt-button">
        {ko ? "엔지니어 옵션 찾기" : "Find Engineer Options"}
      </button>
      <details>
        <summary>{ko ? "인기 IT 서비스" : "Popular IT services"}</summary>
        <div className="oit-popular">
          {requestServices.map((service, i) => (
            <a
              key={service}
              href={`${ko ? "/ko" : ""}/book-engineer/?service=${encodeURIComponent(service)}`}
            >
              {ko ? koreanServices[i] : service}
            </a>
          ))}
        </div>
      </details>
    </form>
  );
}

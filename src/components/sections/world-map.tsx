import projection from "@/data/world-equal-earth.json";

// Independent Natural Earth geography. Share calibration with the offline dot generator.
const project = (name: keyof typeof projection.cities) => ({x:projection.cities[name][0],y:projection.cities[name][1]});
const origins = [
  { name: "London", ...project("London"), dx: -12, dy: -12, anchor: "end" },
  { name: "Frankfurt", ...project("Frankfurt"), dx: 12, dy: 18, anchor: "start" },
  { name: "Dubai", ...project("Dubai"), dx: 10, dy: -8, anchor: "start" },
  { name: "Bengaluru", ...project("Bengaluru"), dx: -10, dy: 18, anchor: "end" },
  { name: "Singapore", ...project("Singapore"), dx: 10, dy: 18, anchor: "start" },
  { name: "Sydney", ...project("Sydney"), dx: 10, dy: 18, anchor: "start" },
  { name: "San Francisco", ...project("San Francisco"), dx: -10, dy: 18, anchor: "end" },
  { name: "New York", ...project("New York"), dx: 10, dy: -10, anchor: "start" },
] as const;
const seoul = project("Seoul");
const koreanCities:Record<string,string>={London:"런던",Frankfurt:"프랑크푸르트",Dubai:"두바이",Bengaluru:"벵갈루루",Singapore:"싱가포르",Sydney:"시드니","San Francisco":"샌프란시스코","New York":"뉴욕"};
export function WorldMap({locale="en"}:{locale?:"en"|"ko"}={}) {
  const targetX = seoul.x, targetY = seoul.y;
  return <div className="kt-world-map-frame" role="region" tabIndex={0} aria-label={locale==="ko"?"국제 협업 지도. 작은 화면에서는 좌우로 스크롤하세요.":"International coordination map. On small screens, scroll horizontally to explore."}><svg className="home-world-map" viewBox="0 0 1000 486.7" role="img" aria-labelledby="world-map-title world-map-description">
    <title id="world-map-title">{locale==="ko"?"전 세계에서 한국으로":"Worldwide to Korea"}</title>
    <desc id="world-map-description">{locale==="ko"?"해외 프로젝트 팀과 서울을 연결하는 개략도입니다. 표시된 경로는 실제 지사나 수행 실적을 의미하지 않습니다.":"Schematic world map connecting international project teams with Seoul. Decorative routes do not represent confirmed offices or completed projects."}</desc>
    <image href="/images/world-equal-earth.svg" x="0" y="0" width="1000" height="486.7" opacity=".34" aria-hidden="true" />
    {origins.map((origin, i) => {
      const x = origin.x;
      const bendY = Math.min(origin.y, targetY) - Math.abs(targetX - x) * .28 + 10;
      const d = `M ${x} ${origin.y} Q ${(x + targetX) / 2} ${bendY} ${targetX} ${targetY}`;
      return <g key={origin.name}>
        <path d={d} fill="none" stroke="#06b6d4" strokeOpacity=".3" strokeWidth="1" />
        <path className="map-route" d={d} pathLength="100" fill="none" stroke="#06b6d4" strokeWidth="1.5" strokeDasharray="8 92" style={{ animationDelay: `${i * -.4}s` }} />
        <circle cx={x} cy={origin.y} r="3.2" fill="white" />
        <text className="map-city-label" x={x + origin.dx} y={origin.y + origin.dy} textAnchor={origin.anchor} fill="white" opacity=".92" fontSize="14" fontWeight="500">{locale==="ko"?koreanCities[origin.name]:origin.name}</text>
      </g>;
    })}
    <circle className="map-pulse" cx={targetX} cy={targetY} r="7" fill="none" stroke="#06b6d4" />
    <circle cx={targetX} cy={targetY} r="5" fill="#06b6d4" />
    <text className="map-seoul-label" x={targetX + 11} y={targetY-9} fill="white" fontSize="14" fontWeight="800">{locale==="ko"?"서울":"Seoul"}</text>
  </svg></div>;
}

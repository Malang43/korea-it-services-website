import type {Locale} from '@/types/site';
type Text=Record<Locale,string>;
export const photographContentModified='2026-12-17';
export type InfrastructurePhotograph={id:string;filename:string;width:number;height:number;title:Text;alt:Text;caption:Text;variants:number[]};
export const infrastructurePhotographs:Record<string,InfrastructurePhotograph>={
 'rack-switching':{id:'rack-switching',filename:'network-rack-green-ethernet-cabling',width:1200,height:900,variants:[480,800,1200],
  title:{en:'Rack-mounted switches and Ethernet cabling',ko:'랙 장착 스위치와 이더넷 배선'},
  alt:{en:'Network switches and routing equipment below bundled green Ethernet patch cables',ko:'녹색 이더넷 패치 케이블 아래에 장착된 네트워크 스위치와 라우팅 장비'},
  caption:{en:'Switching and routing equipment with organized Ethernet patch cables. An equipment view for planning network infrastructure support.',ko:'이더넷 패치 케이블이 정리된 스위칭·라우팅 장비입니다. 네트워크 인프라 지원 범위를 협의할 때 참고할 수 있는 장비 사진입니다.'}},
 'device-inventory':{id:'device-inventory',filename:'business-laptops-storage-shelves',width:1200,height:675,variants:[480,800,1200],
  title:{en:'Business laptops arranged on storage shelves',ko:'보관 선반에 정리된 업무용 노트북'},
  alt:{en:'Stacks of closed business laptops arranged on two storage shelves',ko:'두 개의 보관 선반에 쌓아 정리한 닫힌 업무용 노트북'},
  caption:{en:'Laptop equipment arranged for an inventory discussion. Collection, records and redeployment requirements are agreed for each request.',ko:'장비 목록을 협의할 때 참고할 수 있도록 정리된 노트북입니다. 수거, 기록과 재배치 요건은 개별 요청에 따라 협의합니다.'}},
 'network-switches':{id:'network-switches',filename:'ethernet-switches-equipment-shelf',width:1200,height:675,variants:[480,800,1200],
  title:{en:'Ethernet switches on an equipment shelf',ko:'장비 선반 위의 이더넷 스위치'},
  alt:{en:'Two Ethernet switches with rows of network ports on a white equipment shelf',ko:'흰색 장비 선반 위에 놓인 두 대의 이더넷 스위치와 여러 네트워크 포트'},
  caption:{en:'Network switches with their physical ports visible. Model compatibility and equipment requirements are confirmed from the technical brief.',ko:'물리 포트가 보이는 네트워크 스위치입니다. 모델 호환성과 장비 요건은 기술 작업서를 기준으로 확인합니다.'}},
 'laptop-workstation':{id:'laptop-workstation',filename:'laptop-workstation-device-support',width:1200,height:675,variants:[480,800,1200],
  title:{en:'Laptop and connected workstation equipment',ko:'노트북과 연결된 업무용 장비'},
  alt:{en:'Open laptop with a dark display, power adapter and connected cables on a desk',ko:'책상 위에 놓인 화면이 꺼진 노트북, 전원 어댑터와 연결 케이블'},
  caption:{en:'A laptop and its desk connections illustrate the equipment involved in onsite device support. The image does not establish a completed repair.',ko:'노트북과 책상 주변 연결 장비를 보여 주는 현장 장치 지원 설명용 사진입니다. 수리가 완료되었음을 의미하지 않습니다.'}},
 'server-interior':{id:'server-interior',filename:'server-interior-memory-slots-cooling',width:1200,height:900,variants:[480,800,1200],
  title:{en:'Server interior, memory slots and cooling hardware',ko:'서버 내부, 메모리 슬롯과 냉각 장치'},
  alt:{en:'Open server chassis showing memory slots, a processor heatsink, motherboard and cooling fans',ko:'메모리 슬롯, 프로세서 방열판, 메인보드와 냉각 팬이 보이는 열린 서버 섀시'},
  caption:{en:'An internal server equipment view for discussing hardware inspection and component access. Site permissions and diagnostic actions require confirmation.',ko:'하드웨어 점검과 구성요소 접근 범위를 협의할 때 참고할 수 있는 서버 내부 사진입니다. 현장 권한과 진단 작업은 사전에 확인합니다.'}},
 'ram-components':{id:'ram-components',filename:'ram-module-memory-chips-contacts',width:580,height:480,variants:[360,480,580],
  title:{en:'RAM module memory chips and contacts',ko:'RAM 모듈의 메모리 칩과 접점'},
  alt:{en:'Close-up of black memory chips and gold contacts on a green RAM module',ko:'녹색 RAM 모듈의 검은색 메모리 칩과 금색 접점 확대 모습'},
  caption:{en:'Memory chips and contacts on a RAM module. Component compatibility is confirmed from the equipment specification before sourcing.',ko:'RAM 모듈의 메모리 칩과 접점을 보여 줍니다. 부품 공급 전에 장비 사양을 기준으로 호환성을 확인합니다.'}},
 'laptop-hardware':{id:'laptop-hardware',filename:'laptop-interior-motherboard-battery-fan',width:1200,height:1600,variants:[480,800,1200],
  title:{en:'Laptop motherboard, battery and cooling fan',ko:'노트북 메인보드, 배터리와 냉각 팬'},
  alt:{en:'Opened laptop chassis with a blue motherboard, battery, internal shields and cooling fan',ko:'파란색 메인보드, 배터리, 내부 실드와 냉각 팬이 보이는 열린 노트북 섀시'},
  caption:{en:'An opened laptop illustrates physical component access for a hardware diagnostic brief. It does not identify an engineer or prove a repair outcome.',ko:'하드웨어 진단 범위를 협의하기 위해 구성요소 접근 위치를 보여 주는 열린 노트북 사진입니다. 특정 엔지니어나 수리 결과를 나타내지 않습니다.'}},
 'device-transport':{id:'device-transport',filename:'laptops-protective-equipment-case',width:1200,height:1600,variants:[480,800,1200],
  title:{en:'Laptops in a protective equipment case',ko:'장비 보호 케이스에 담긴 노트북'},
  alt:{en:'Several closed laptops standing inside a blue protective equipment case',ko:'파란색 장비 보호 케이스 안에 세워 놓은 여러 대의 닫힌 노트북'},
  caption:{en:'Laptop equipment in a protective case. This illustrates handling and inventory scope, without asserting data sanitization or certified disposal.',ko:'보호 케이스에 담긴 노트북입니다. 취급과 장비 목록 관리 범위를 설명하는 사진이며 데이터 삭제나 인증된 폐기를 증명하지 않습니다.'}},
};
export const heroPhotographIds=['rack-switching','device-inventory','network-switches','server-interior','laptop-workstation'] as const;
export const servicePhotographIds:Record<string,string>={rack:'rack-switching',network:'network-switches',datacenter:'server-interior',desktop:'laptop-workstation',retirement:'device-transport',supply:'network-switches'};
export const serviceGalleryIds:Record<string,string[]>={
 'server-data-center':['server-interior'],
 'desktop-euc-support':['laptop-hardware'],
 'it-asset-lifecycle':['device-inventory'],
 'it-equipment-supply-fiber-optics':['ram-components'],
 'onsite-it-field-engineering':['rack-switching'],
 'microsoft-endpoint-support':['laptop-workstation','laptop-hardware'],
 'structured-cabling-migration':['rack-switching'],
};
const servicePageHero:Record<string,string>={'server-data-center':'rack-switching','network-infrastructure':'network-switches','desktop-euc-support':'laptop-workstation','it-asset-lifecycle':'device-transport','it-equipment-supply-fiber-optics':'network-switches'};
export function photographSrc(photo:InfrastructurePhotograph,width=photo.width){return `/images/infrastructure/${photo.filename}-${width}.webp`;}
export function photographSrcSet(photo:InfrastructurePhotograph){return photo.variants.map(width=>`${photographSrc(photo,width)} ${width}w`).join(', ');}
/** Only images actually shown on a page qualify for its image sitemap/graph. */
export function pagePhotographs(slug:string):InfrastructurePhotograph[]{
 const ids=slug===''?[...heroPhotographIds]:slug==='services'?Object.values(servicePhotographIds):slug.startsWith('services/')?[servicePageHero[slug.slice(9)],...(serviceGalleryIds[slug.slice(9)]||[])].filter(Boolean):[];
 return [...new Set(ids)].map(id=>infrastructurePhotographs[id]);
}

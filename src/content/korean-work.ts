import { projectMedia } from "@/content/project-media";
import type { Photo } from "@/components/ui/reference-ui";
export function koPhoto(key:keyof typeof projectMedia,caption:string,ratio:Photo["ratio"]="landscape"):Photo { return {...projectMedia[key],label:caption,caption,ratio}; }
export const koreanPhotos={
 cabling:koPhoto("cabling","양단 라벨링 후 다시 정리한 패치 패널"),
 switch:koPhoto("switch","스택·전원·업링크 연결 완료: 현장 라벨 비식별 처리 필요"),
 equipment:koPhoto("equipment","철거 후 시리얼 확인을 위해 쌓아 둔 네트워크 장비"),
 servers:koPhoto("servers","랙에서 분리해 재고 조사를 기다리는 서버","portrait"),
 rack:koPhoto("rack","철거 전 고객 랙에 있던 서버","portrait"),
 staging:koPhoto("staging","작업 전 준비한 전원공급장치와 스택 케이블","case"),
 units:koPhoto("units","랙 장착 전 Catalyst 9300 세 대","case"),
 ups:koPhoto("ups","링크 표시등을 확인한 UPS 네트워크 관리 카드 연결"),
 rear:koPhoto("rear","Catalyst 3650 스택 후면: 스택 케이블, 이중 전원, 패치 케이블"),
 founder:koPhoto("founder","담당 엔지니어 인물 사진","portrait"),
};
export const koreanCases=[
 {slug:"work/catalyst-9300-stack-seoul",photo:koreanPhotos.cabling,category:"현장 · 네트워크",rows:[["고객","다국적 기업 서울 사무실 (비공개)"],["수주 경로","글로벌 필드서비스 벤더 (참고 기록)"],["작업 시간","19:50–23:55, 저녁 작업 (참고 기록)"],["범위","랙 장착, 스택·전원 연결, 업링크, 재패칭, 라벨링"],["완료","사진 보고서와 현장 확인 서명 (공개 승인 대기)"]],sections:[["작업 내용","참고 기록은 사무실 액세스 스위치를 Catalyst 9300 세 대 스택으로 교체한 작업입니다. 다음 날 업무에 지장이 없도록 저녁 시간에 진행하며, 설정은 벤더의 원격 네트워크 팀이 담당한 것으로 기술되어 있습니다."],["수행 내역","전원공급장치와 StackWise 케이블을 준비하고 세 대를 랙에 장착한 뒤 스택과 이중 전원을 연결했습니다. 업링크와 액세스 포트를 옮기고 콘솔·업링크 양단을 라벨링했으며, 패치 패널을 벨크로로 다시 정리한 참고 사례입니다."],["원격 팀과의 협업","원격 네트워크 팀이 통화를 유지하며 각 단계를 확인한 뒤 다음 케이블 묶음으로 넘어간 것으로 기록되어 있습니다."]],result:"참고 결과: 단일 작업 시간대 완료와 현장 확인 서명. 회사 실적으로서의 공개 승인과 실제 결과 검증은 대기 중입니다.",gallery:"four" as const,photos:[koreanPhotos.staging,koreanPhotos.units,{...koreanPhotos.switch,ratio:"case" as const},{...koreanPhotos.cabling,ratio:"case" as const}]},
 {slug:"work/server-decommission-gyeonggi",photo:koreanPhotos.rack,category:"장비 철거",rows:[["고객","경기도 고객 현장 (비공개)"],["장비","Dell PowerEdge 2U 서버"],["데이터","고객 절차에 따른 드라이브 처리 (참고 기록)"],["폐기","처리업체 인계 및 서명 (승인·검증 대기)"],["완료","당일 (참고 기록)"]],sections:[["작업 내용","고객 랙의 Dell PowerEdge를 철거하고 자산 기록용 증빙을 확보하는 참고 사례입니다. 실제 데이터 처리 절차와 처리업체의 허가는 별도 확인이 필요합니다."],["현장 대응","참고 기록에는 디스패치 앱의 주소가 잘못되어 올바른 건물을 찾고 담당자와 랙·장비를 확인한 뒤 작업을 진행한 과정이 담겨 있습니다."],["수행 내역","서버를 종료·철거하고 드라이브와 부품을 기록한 뒤 고객 절차에 따라 처리하고 장비 인계 서명을 받은 것으로 기술되어 있습니다. 이 내용의 회사 실적 공개는 승인 전입니다."]],result:"참고 결과: 사진, 자산 정보, 서명된 인계 문서를 포함한 완료 보고. 실제 문서와 처리업체 정보는 확인 중입니다.",gallery:"narrow" as const,photos:[{...koreanPhotos.rack,ratio:"case" as const}]},
 {slug:"work/cable-connectivity-seoul-office",photo:koreanPhotos.rear,category:"현장 · 네트워크",rows:[["고객","다국적 기업 서울 사무실 (비공개)"],["수주 경로","글로벌 필드서비스 벤더 (참고 기록)"],["랙 구성","Cisco Catalyst 3650 세 대 스택, 통신사 회선, 네트워크 카드 장착 APC UPS"],["완료","사진과 현장 서명 보고서 (공개 승인 대기)"]],sections:[["작업 내용","스위치 스택, 통신사 회선과 UPS가 있는 사무실 통신실에서 케이블 연결을 지원한 참고 사례입니다. 티켓과 설정은 벤더 원격 팀이, 현장 연결은 현장 엔지니어가 맡는 구조입니다."],["수행 내역","요청된 연결을 포트별로 진행하고 UPS 네트워크 관리 카드의 링크 표시등 상태를 공유했습니다. Catalyst 3650 스택 케이블과 전원을 점검하고 랙 앞뒤를 사진으로 기록한 것으로 기술되어 있습니다."],["원격 팀과의 협업","원격 팀이 Teams 통화로 참여해 다음 작업 전에 각 연결을 확인한 참고 기록입니다. 고객 정보와 현장 라벨은 공개 전에 비식별 처리가 필요합니다."]],result:"참고 결과: 한 번의 방문으로 완료하고 현장 담당자가 벤더 보고서에 서명. 실제 실적 공개 승인은 확인 중입니다.",gallery:"two" as const,photos:[koreanPhotos.ups,koreanPhotos.rear]},
] as const;

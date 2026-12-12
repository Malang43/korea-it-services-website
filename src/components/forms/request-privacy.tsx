import type { Locale } from "@/types/site";
export function RequestPrivacy({ locale }: { locale: Locale }) {
  const sections =
    locale === "ko"
      ? [
          [
            "사업자 검토용 개인정보 안내",
            "온라인 접수 활성화 전 검토용 안내입니다. 개인정보 문의 및 삭제 요청: info@onsiteitdesk.com. 보관 기간과 국외 이전 조건은 사업자가 확정해야 합니다.",
          ],
          [
            "수집 정보 및 이용 목적",
            "성명, 회사, 업무 이메일, 국제 전화번호, 선택한 WhatsApp 번호, 작업 위치, 일정, 인원, 기술 요구 사항, 출입 요건 및 지시 사항을 수집합니다. 견적 준비, 엔지니어 추천 및 수동 일정 조율에 사용합니다. 비밀번호나 기밀 설정은 보내지 마세요.",
          ],
          [
            "수신자 및 처리 제공업체",
            "Netlify는 웹사이트와 요청 처리를 호스팅합니다. Resend는 업무 알림과 확인 이메일을 전송하며 Zoho Mail의 업무 메일함에 요청이 보관됩니다. 담당자는 필요한 작업 정보만 엔지니어와 공유하여 수동 조율합니다. WhatsApp을 선택하고 동의한 경우 담당자가 직접 연락할 수 있습니다. 메시지는 자동 발송되지 않습니다.",
          ],
          [
            "보관 및 삭제",
            "별도 애플리케이션 데이터베이스는 없습니다. 활성화 후 요청은 이메일로 관리됩니다. 보관 일정은 사업자 검토 대기 중입니다. info@onsiteitdesk.com으로 열람 또는 삭제를 요청하면 신원을 확인하고 업무 메일함과 관련 처리 제공업체에서 삭제 여부를 검토합니다. 제공업체 로그와 백업에는 각 제공업체의 정책이 적용될 수 있습니다.",
          ],
          [
            "요청 상태",
            "접수 확인은 예약 확정이나 구속력 있는 견적이 아닙니다. 가용성, 작업 범위, 출장비, 가격 및 일정은 담당자가 별도로 확인합니다. 개인정보 관련 법률 준수 또는 인증에 대한 독립 검증을 주장하지 않습니다.",
          ],
        ]
      : [
          [
            "Privacy notice — prepared for business review",
            "This notice requires business review before online delivery is activated. Contact info@onsiteitdesk.com for privacy assistance or deletion requests. The business must approve retention periods and applicable international transfer arrangements.",
          ],
          [
            "Information and purpose",
            "We collect your name, company, business email, international phone number, optional WhatsApp number, site location, requested schedule, engineer count, work description, technical requirements and access instructions to prepare quotations, recommend engineers and coordinate work manually. Do not send passwords, credentials or confidential network configurations.",
          ],
          [
            "Recipients and providers",
            "Netlify hosts the site and processes requests. Resend sends owner notifications and acknowledgements. Requests are managed in the business Zoho Mail inbox. The owner shares necessary work details with prospective engineers for manual coordination. If you select and consent to WhatsApp contact, the owner may contact you manually through WhatsApp. No WhatsApp messages are sent automatically.",
          ],
          [
            "Retention and deletion",
            "There is no application database or independent submission backup. Once enabled, requests are retained in email. A retention schedule awaits business approval. Request access or deletion at info@onsiteitdesk.com; the business will verify the request and review removal from its mailbox and relevant providers. Provider logs and backups may follow their own retention policies.",
          ],
          [
            "Request terms",
            "Acknowledgement is not a confirmed booking or binding quotation. Availability, scope, travel, pricing and scheduling require manual confirmation. No independently verified compliance certification is claimed.",
          ],
        ];
  return (
    <div className="kt-container kt-article">
      <section><h2>{locale==="ko"?"사업자 및 신규 문의 유형":"Business identity and additional enquiries"}</h2><p>{locale==="ko"?"공개 브랜드는 Onsite IT Desk이며 등록 사업자는 Onsite IT Support(온사이트 아이티 서포트), 사업자등록번호 477-76-00656입니다. 소재지는 대한민국 서울이며 문의 이메일은 info@onsiteitdesk.com입니다. 파트너 신청에는 신청 유형, 회사 또는 전문가명, 업무 연락처, 국가와 지원 지역, 선택 URL, 전문 분야, 경험 및 협력 관심 정보를 사용합니다. 장비 공급 문의에는 분류, 제조사, 모델, 수량, 배송지와 희망 날짜를 사용하며 자산 철거 문의에는 장비와 인수인계 요건을 사용합니다. 모두 문의 검토 및 수동 답변 목적으로 처리합니다. 신분증, 은행 정보, 인증 정보 또는 원본 이력서는 수집하지 않습니다.":"The public brand is Onsite IT Desk. The registered business is Onsite IT Support (온사이트 아이티 서포트), registration 477-76-00656, located in Seoul, Republic of Korea. Contact: info@onsiteitdesk.com. Partner applications use applicant type, company/professional name, business contact details, country, service region, optional URL, specializations, experience and collaboration interests. Equipment enquiries use category, manufacturer, model, quantity, destination and requested date; retirement enquiries use equipment and handover requirements. These are used to review the enquiry and respond manually. Identity documents, bank details, credentials and original CV uploads are not collected."}</p></section>
      {sections.map(([title, text]) => (
        <section key={title}>
          <h2>{title}</h2>
          <p>{text}</p>
        </section>
      ))}
    </div>
  );
}

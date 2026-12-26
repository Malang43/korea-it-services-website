export const text = (en: string, ko: string) => ({ en, ko });
export const platformServices = [
  {
    id: "hands",
    slug: "remote-smart-hands",
    title: text("Smart Hands & Remote Hands", "스마트 핸즈 및 리모트 핸즈"),
    description: text(
      "Local hands for your remote engineering team.",
      "원격 엔지니어링 팀을 위한 현장 기술 지원.",
    ),
    image: "hands",
    icon: "headset",
    skills: ["Console connectivity", "Runbook execution", "Visual checks"],
  },
  {
    id: "rack",
    slug: "server-data-center",
    anchor: "rack-and-stack",
    title: text("Rack & Stack", "랙 설치 및 장비 배치"),
    description: text(
      "Careful installation. Documented handover.",
      "정확한 장비 설치와 문서화된 인수인계.",
    ),
    image: "rack",
    icon: "layers",
    skills: ["Rack installation", "Asset checks", "Cable management"],
  },
  {
    id: "network",
    slug: "network-infrastructure",
    title: text("Network Infrastructure", "네트워크 인프라"),
    description: text(
      "Connect, migrate and troubleshoot with confidence.",
      "기업 네트워크 연결, 이전 및 문제 점검.",
    ),
    image: "network",
    icon: "network",
    skills: ["LAN/WAN", "Routers & switches", "Firewall support"],
  },
  {
    id: "datacenter",
    slug: "server-data-center",
    title: text("Data Center & Server Support", "데이터센터 및 서버 지원"),
    description: text(
      "Practical care for critical infrastructure.",
      "핵심 인프라를 위한 실무 현장 지원.",
    ),
    image: "datacenter",
    icon: "server",
    skills: ["Server hardware", "Diagnostics", "Drive replacement"],
  },
  {
    id: "desktop",
    slug: "desktop-euc-support",
    title: text("Desktop & EUC Support", "데스크톱 및 EUC 지원"),
    description: text(
      "Keep your people and devices working.",
      "업무용 장치와 사용자를 위한 IT 지원.",
    ),
    image: "desktop",
    icon: "monitor",
    skills: ["Windows 10/11", "Reimaging", "Peripheral support"],
  },
  {
    id: "workplace",
    slug: "av-workplace-technology",
    title: text("AV & Workplace Technology", "AV 및 업무 공간 기술"),
    description: text(
      "Meeting-room checks and specialist coordination.",
      "회의실 장비 점검과 전문 기술팀 협업.",
    ),
    image: "workplace",
    icon: "video",
    skills: ["Meeting-room surveys", "Equipment inventory", "AV coordination"],
  },
  {
    id: "retirement",
    slug: "it-asset-lifecycle",
    title: text(
      "IT Asset Decommissioning & Secure Disposal",
      "IT 자산 철거 및 안전한 폐기 협의",
    ),
    description: text(
      "Retire equipment with a clear chain of handover.",
      "명확한 인수인계 절차에 따른 장비 철거.",
    ),
    image: "retirement",
    icon: "recycle",
    skills: ["Asset inventory", "Rack removal", "Disposal coordination"],
  },
  {
    id: "supply",
    slug: "it-equipment-supply-fiber-optics",
    title: text(
      "IT Equipment Supply & Fiber Optics",
      "IT 장비 공급 및 광 연결 문의",
    ),
    description: text(
      "Share your specification. Request a sourcing review.",
      "장비 사양을 보내 공급 가능 여부를 확인하세요.",
    ),
    image: "supply",
    icon: "cable",
    skills: ["Hardware sourcing enquiries", "SFP / SFP+", "Fiber connectivity"],
  },
] as const;

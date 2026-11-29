import type { Locale } from "@/lib/types";

export type ServiceOffering = {
  id: string;
  title: string;
  description: string;
};

export type EquipmentLink = {
  label: string;
  slug: string;
};

export type EquipmentCategory = {
  id: string;
  title: string;
  description: string;
  items: EquipmentLink[];
};

export type ServicesCopy = {
  label: string;
  title: string;
  lead: string;
  offeringsLabel: string;
  offeringsTitle: string;
  offeringsLead: string;
  equipmentLabel: string;
  equipmentTitle: string;
  equipmentLead: string;
  brandsLabel: string;
  viewDocs: string;
  ctaTitle: string;
  ctaLead: string;
  ctaButton: string;
  offerings: ServiceOffering[];
  equipment: EquipmentCategory[];
};

const ko: ServicesCopy = {
  label: "Practice",
  title: "서비스",
  lead: "건축·공장·실내·외부 공간을 설계하고 건축 인허가 업무를 지원합니다. 대지와 사용 목적을 검토해 설계 범위를 정하고, 배치와 평면부터 재료와 도면까지 구체화합니다.",
  offeringsLabel: "업무",
  offeringsTitle: "설계 분야",
  offeringsLead: "신축·증축·개축에 필요한 설계와 인허가 업무를 프로젝트의 용도, 현장 조건, 일정에 맞춰 협의합니다.",
  equipmentLabel: "Studies",
  equipmentTitle: "제품 및 기술 자료",
  equipmentLead: "제품별 사양과 설치·유지관리 자료를 확인할 수 있습니다.",
  brandsLabel: "",
  viewDocs: "관련 자료 보기",
  ctaTitle: "프로젝트 상담",
  ctaLead: "프로젝트 위치, 필요한 업무, 희망 일정을 알려 주세요. 내용을 검토한 뒤 상담 일정을 안내해 드리겠습니다.",
  ctaButton: "프로젝트 문의",
  offerings: [
    {
      id: "architecture",
      title: "건축 설계",
      description: "주택, 업무 공간, 상업시설, 문화시설의 신축·증축·개축을 계획합니다. 대지의 진입 조건과 채광을 살펴 건물의 배치, 층별 공간 구성, 입면과 구조 계획을 제안합니다."
    },
    {
      id: "interior",
      title: "실내 설계",
      description: "사무실, 상점, 주거 공간에서 사람이 이동하고 머무는 방식을 살핍니다. 필요한 기능에 맞춰 공간을 배치하고 재료, 조명, 가구 계획을 구체화합니다."
    },
    {
      id: "between",
      title: "외부 공간 설계",
      description: "마당, 진입로, 보행 공간이 건물과 자연스럽게 이어지도록 계획합니다. 차량과 보행자의 동선을 검토하고, 외부 공간의 쓰임에 맞춰 포장과 휴게 공간의 배치를 제안합니다."
    },
    {
      id: "factory-design",
      title: "공장 설계",
      description: "생산 공정과 설비 배치, 원자재 반입부터 완제품 출하까지의 흐름을 고려해 공장 배치와 평면을 계획합니다. 작업자와 차량의 동선, 적재·보관 공간, 설비 점검과 향후 증설에 필요한 여유 공간도 함께 검토합니다."
    },
    {
      id: "permitting",
      title: "건축 인허가",
      description: "사업 초기에는 대지와 건축물의 용도에 따라 필요한 인허가 절차와 제출 자료를 검토합니다. 협의한 업무 범위에 맞춰 신청 도면과 서류를 준비하고, 관계 기관의 협의와 보완 요청에 대응합니다."
    }
  ],
  equipment: [
    {
      id: "house",
      title: "주택",
      description: "하루의 빛이 방을 건너가는 순서를 먼저 정합니다.",
      items: [],
    },
    {
      id: "culture",
      title: "문화",
      description: "머무름과 스침이 겹치는 공공의 장면을 만듭니다.",
      items: [],
    },
    {
      id: "work",
      title: "업무",
      description: "집중과 마주침이 선을 따라 자연스럽게 이어지게 합니다.",
      items: [],
    },
  ],
};

const en: ServicesCopy = {
  label: "Practice",
  title: "Services",
  lead: "We design buildings, factories, interiors, and outdoor spaces, and support building permit applications. We review the site and its intended use with you, then develop the layout, plans, materials, and drawings.",
  offeringsLabel: "Work",
  offeringsTitle: "Design services",
  offeringsLead: "We define the scope of design and permitting for new buildings, extensions, and alterations based on the intended use, site conditions, and project schedule.",
  equipmentLabel: "Studies",
  equipmentTitle: "Products and technical documents",
  equipmentLead: "Browse product specifications and installation and maintenance documents.",
  brandsLabel: "",
  viewDocs: "View documents",
  ctaTitle: "Project consultation",
  ctaLead: "Tell us where the project is located, what work you need, and when you hope to start. We’ll review your inquiry and get in touch to discuss it.",
  ctaButton: "Project inquiry",
  offerings: [
    {
      id: "architecture",
      title: "Architectural design",
      description: "We design new buildings, extensions, and alterations for homes, workplaces, commercial spaces, and cultural facilities. Site access and daylight inform the building layout, arrangement of each floor, elevations, and structural concept."
    },
    {
      id: "interior",
      title: "Interior design",
      description: "We study how people move through and use offices, shops, and homes. The layout, materials, lighting, and furniture are developed around the needs of each space."
    },
    {
      id: "between",
      title: "Outdoor space design",
      description: "We design courtyards, entrances, and pedestrian areas that connect buildings to their surroundings. We consider vehicle and pedestrian routes, surfaces, and places to gather or rest."
    },
    {
      id: "factory-design",
      title: "Factory design",
      description: "We plan factory sites and layouts around production processes, equipment placement, and the movement of materials from intake to dispatch. We also consider routes for workers and vehicles, loading and storage areas, access for maintenance, and room for future expansion."
    },
    {
      id: "permitting",
      title: "Building permits",
      description: "We review the approvals and documents required for the site and intended building use early in the project. Within the agreed scope, we prepare application drawings and documents and respond to agency comments and requests for revisions."
    }
  ],
  equipment: [
    {
      id: "house",
      title: "Houses",
      description: "We decide the order in which daylight crosses a room.",
      items: [],
    },
    {
      id: "culture",
      title: "Culture",
      description: "Public scenes where lingering and passing overlap.",
      items: [],
    },
    {
      id: "work",
      title: "Work",
      description: "Focus and encounter follow the same line.",
      items: [],
    },
  ],
};

export const servicesCopy: Record<Locale, ServicesCopy> = { ko, en };

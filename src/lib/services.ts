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
  lead: "건축, 실내, 외부 공간을 설계합니다. 상담에서 프로젝트 범위를 정하고 배치, 평면, 재료와 도면을 구체화합니다.",
  offeringsLabel: "업무",
  offeringsTitle: "설계 분야",
  offeringsLead: "프로젝트의 용도와 대지 조건에 맞춰 필요한 설계 범위를 함께 정합니다.",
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
      "id": "architecture",
      "title": "건축 설계",
      "description": "신축·증축·개축에 필요한 배치, 평면, 입면과 구조 계획을 제안합니다. 주택, 업무 공간, 상업시설과 문화시설을 다룹니다."
    },
    {
      "id": "interior",
      "title": "실내 설계",
      "description": "사무실, 상점, 주거 공간의 배치와 동선을 계획하고 재료, 조명, 가구를 제안합니다."
    },
    {
      "id": "between",
      "title": "외부 공간 설계",
      "description": "마당, 진입로, 건물과 거리가 만나는 외부 공간을 설계합니다."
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
  lead: "We design buildings, interiors, and outdoor spaces. We agree on the scope with you, then develop the site layout, floor plans, materials, and drawings.",
  offeringsLabel: "Work",
  offeringsTitle: "Design services",
  offeringsLead: "We define the scope with you based on the project’s purpose and site conditions.",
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
      "id": "architecture",
      "title": "Architectural design",
      "description": "We develop site layouts, floor plans, elevations, and structural concepts for new buildings, extensions, and alterations. Our work covers homes, workplaces, retail, and cultural buildings."
    },
    {
      "id": "interior",
      "title": "Interior design",
      "description": "We plan layouts and circulation and propose materials, lighting, and furniture for offices, shops, and homes."
    },
    {
      "id": "between",
      "title": "Outdoor space design",
      "description": "We design courtyards, entrances, and outdoor spaces that connect buildings to the street."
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

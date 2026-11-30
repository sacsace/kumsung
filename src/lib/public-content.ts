import type { GalleryItem, PerformanceItem, SiteContent } from "@/lib/types";
import { servicesCopy } from "@/lib/services";

const BLANK_COMPANY = new Set(["", "—", "-", "–", "스튜디오", "studio"]);

export function visibleCompanyValue(value: string | undefined) {
  const text = (value || "").trim();
  return BLANK_COMPANY.has(text.toLowerCase()) || BLANK_COMPANY.has(text) ? "" : text;
}

export function isSamplePerformance(row: Pick<PerformanceItem, "client">) {
  return /설계 스터디|design study/i.test(row.client || "");
}

export function isTestGalleryItem(item: Pick<GalleryItem, "title" | "caption">) {
  const junk = (value: string) => {
    const text = value.trim();
    return text.length >= 5 && /^(.)\1+$/.test(text);
  };
  return junk(item.title || "") || junk(item.caption || "");
}

// Update only exact legacy defaults so that CMS edits survive deploys.
const copyRevisions = {
  ko: [
    ["hero.headline","기술과 신뢰로 완성하는 공간","공간의 쓰임에서 시작하는 설계"],
    ["hero.subheadline","고객의 구상에 현장에 맞는 기술을 더합니다. 공간의 기능과 세부 마감까지 고려해 오래도록 가치를 지니는 공간을 만들어갑니다.","대지 조건과 사용자의 동선을 살피고, 공간의 기능과 마감까지 함께 계획합니다."],
    ["greeting.title","신뢰를 바탕으로, 공간의 가치를 만듭니다.","공간의 목적을 이해하는 것부터 시작합니다"],
    ["greeting.body","Kumsung Engineering을 찾아주셔서 감사합니다.\n우리는 고객의 생각과 공간의 목적을 이해하는 것에서 시작합니다. 사용자의 편의와 동선, 기능과 미감을 함께 고려하며, 작은 디테일까지 세심하게 살펴 오래도록 가치를 지니는 공간을 추구합니다.\n좋은 결과는 충분한 소통과 약속을 지키는 과정에서 나온다고 믿습니다. 고객의 요구에 귀 기울이고, 현장 여건에 맞는 합리적인 해결책을 제안하며, 모든 프로젝트에 책임 있는 자세로 임하겠습니다.\n고객의 구상이 실질적인 가치로 이어질 수 있도록, 신뢰할 수 있는 파트너로 함께하겠습니다.\n감사합니다.","금성엔지니어링을 찾아주셔서 감사합니다.\n고객의 구상과 공간의 용도를 먼저 살핍니다. 사용자의 동선과 편의, 공간의 기능과 인상을 함께 고려해 설계 방향을 제안합니다.\n프로젝트가 진행되는 동안 주요 결정과 일정을 공유하고, 현장 여건에 맞춰 계획을 구체화합니다.\n함께 논의하고 싶은 프로젝트가 있다면 문의해 주세요."],
    ["team.title","함께 만드는 공간","구성원"],
    ["team.lead","좋은 공간은 서로의 생각을 나누고 세심하게 조율하는 과정에서 완성됩니다. Kumsung Engineering은 고객의 요구에 귀 기울이고, 구성원 간 긴밀한 협업을 통해 현장에 맞는 해결책을 찾아갑니다. 작은 디테일부터 전체의 완성도까지, 각자의 역할에 책임을 다하며 공간의 가치를 함께 만들어갑니다.","건축과 실내, 외부 공간을 함께 설계하는 금성엔지니어링의 구성원을 소개합니다."],
    ["team.ceo.bio","대표 입니다.",""],
    ["gallery.title","공간의 기록","자료실"],
    ["gallery.lead","구상부터 완성까지, 공간이 만들어지는 과정을 기록합니다. 도면과 현장 사진, 완성된 공간의 디테일을 통해 Kumsung Engineering의 생각과 작업 과정을 소개합니다.","설계 도면, 현장 사진, 완성된 공간을 모았습니다."],
    ["services.lead","건축 설계, 실내 설계, 외부 공간을 수행합니다. 상담에서 업무 범위를 정하고, 배치와 평면부터 재료와 도면까지 제안합니다.","건축, 실내, 외부 공간을 설계합니다. 상담에서 프로젝트 범위를 정하고 배치, 평면, 재료와 도면을 구체화합니다."],
    ["services.offeringsTitle","수행하는 일","설계 분야"],
    ["services.offeringsLead","각 업무는 상담으로 범위를 정한 뒤, 해당 프로젝트 문의로 이어집니다.","프로젝트의 용도와 대지 조건에 맞춰 필요한 설계 범위를 함께 정합니다."],
    ["services.equipmentTitle","작업의 결","제품 및 기술 자료"],
    ["services.equipmentLead","사용 목적과 운영 조건에 맞는 설비를 검토합니다. 성능과 설치 환경, 유지관리 요건을 함께 고려해 적합한 구성을 제안합니다.","제품별 사양과 설치·유지관리 자료를 확인할 수 있습니다."],
    ["services.ctaLead","프로젝트 위치와 필요한 업무, 희망 일정을 알려주세요. 내용을 검토한 후 상담을 통해 진행 방향을 안내해드리겠습니다.","프로젝트 위치, 필요한 업무, 희망 일정을 알려 주세요. 내용을 검토한 뒤 상담 일정을 안내해 드리겠습니다."],
    ["services.offerings.0.description","신축과 증축·개축의 배치, 평면, 입면, 구조 계획을 합니다. 주택, 업무 공간, 상업시설, 문화시설이 대상입니다.","신축·증축·개축에 필요한 배치, 평면, 입면과 구조 계획을 제안합니다. 주택, 업무 공간, 상업시설과 문화시설을 다룹니다."],
    ["services.offerings.1.description","실의 구성, 동선, 재료, 조명, 가구 배치를 제안합니다. 사무실, 상점, 주거 실내가 대상입니다.","사무실, 상점, 주거 공간의 배치와 동선을 계획하고 재료, 조명, 가구를 제안합니다."],
    ["services.offerings.2.title","외부 공간","외부 공간 설계"],
    ["services.offerings.2.description","마당, 진입, 건물과 길이 만나는 공간을 설계합니다. 대지 안의 외부와 사이 공간이 대상입니다.","마당, 진입로, 건물과 거리가 만나는 외부 공간을 설계합니다."],
    ["greeting.title","공간의 목적을 이해하는 것부터 시작합니다","공간의 쓰임을 이해하는 설계"],
    ["greeting.body","금성엔지니어링을 찾아주셔서 감사합니다.\n고객의 구상과 공간의 용도를 먼저 살핍니다. 사용자의 동선과 편의, 공간의 기능과 인상을 함께 고려해 설계 방향을 제안합니다.\n프로젝트가 진행되는 동안 주요 결정과 일정을 공유하고, 현장 여건에 맞춰 계획을 구체화합니다.\n함께 논의하고 싶은 프로젝트가 있다면 문의해 주세요.","금성엔지니어링은 첸나이에서 건축물과 실내외 공간을 설계합니다.\n주택과 업무 공간, 상업시설, 문화시설의 용도와 현장 조건을 살피고 고객과 설계 범위를 정합니다.\n건축 설계에서는 건물의 위치와 진입 방향, 층별 공간을 계획합니다. 실내 설계에서는 사람의 동선과 머무는 자리를 기준으로 조명, 가구, 재료를 정합니다.\n마당과 진입로는 실내와 자연스럽게 이어지도록 계획합니다. 설계가 진행되는 동안 배치와 도면을 함께 보며 주요 결정과 일정을 공유합니다.\n새 공간을 구상 중이라면 프로젝트 위치, 용도, 희망 일정을 알려 주세요. 상담에서 필요한 설계 업무와 다음 단계를 함께 정하겠습니다."],
    ["company.branchIndia","방문은 약속 후","방문 전 미리 일정을 잡아 주세요."],
    ["gallery.lead","설계 도면, 현장 사진, 완성된 공간을 모았습니다.","설계 도면과 현장 사진을 통해 공간이 만들어지는 과정을 기록합니다."],
    ["services.lead","건축, 실내, 외부 공간을 설계합니다. 상담에서 프로젝트 범위를 정하고 배치, 평면, 재료와 도면을 구체화합니다.","건축·공장·실내·외부 공간을 설계하고 건축 인허가 업무를 지원합니다. 대지와 사용 목적을 검토해 설계 범위를 정하고, 배치와 평면부터 재료와 도면까지 구체화합니다."],
    ["services.offeringsLead","프로젝트의 용도와 대지 조건에 맞춰 필요한 설계 범위를 함께 정합니다.","신축·증축·개축에 필요한 설계와 인허가 업무를 프로젝트의 용도, 현장 조건, 일정에 맞춰 협의합니다."],
    ["services.offerings.0.description","신축·증축·개축에 필요한 배치, 평면, 입면과 구조 계획을 제안합니다. 주택, 업무 공간, 상업시설과 문화시설을 다룹니다.","주택, 업무 공간, 상업시설, 문화시설의 신축·증축·개축을 계획합니다. 대지의 진입 조건과 채광을 살펴 건물의 배치, 층별 공간 구성, 입면과 구조 계획을 제안합니다."],
    ["services.offerings.1.description","사무실, 상점, 주거 공간의 배치와 동선을 계획하고 재료, 조명, 가구를 제안합니다.","사무실, 상점, 주거 공간에서 사람이 이동하고 머무는 방식을 살핍니다. 필요한 기능에 맞춰 공간을 배치하고 재료, 조명, 가구 계획을 구체화합니다."],
    ["services.offerings.2.description","마당, 진입로, 건물과 거리가 만나는 외부 공간을 설계합니다.","마당, 진입로, 보행 공간이 건물과 자연스럽게 이어지도록 계획합니다. 차량과 보행자의 동선을 검토하고, 외부 공간의 쓰임에 맞춰 포장과 휴게 공간의 배치를 제안합니다."],
  ],
  en: [
    ["hero.headline","Points & lines","Design shaped by how people use space"],
    ["hero.subheadline","An architecture studio. A point holds. A line leads.","We consider site conditions and how people move through a space, then plan its functions and finishes."],
    ["hero.subheadline","We consider site conditions and how people move through a space, then plan its functions and finishes.","We study the site and how people will use the space to guide its layout and finishes."],
    ["hero.ctaLabel","Studio","About us"],
    ["greeting.title","We build the value of a space on trust.","We start with what the space is for"],
    ["greeting.body","Thank you for visiting Kumsung Engineering.\nWe begin by understanding what you have in mind and what the space is for. We look at comfort, movement, function, and appearance, including the small details, and propose a space that holds its value in daily use.\nA good result comes from clear communication and keeping our word. We listen to what you need, propose a practical response to the site, and take responsibility for every project.\nWe will work with you so that your idea becomes something you can use.\nThank you.","Thank you for visiting Kumsung Engineering.\nWe begin by listening to your ideas and understanding how the space will be used. Circulation, comfort, function, and appearance guide our design proposals.\nThroughout the project, we share key decisions and schedules and develop the design to suit the site.\nIf you have a project in mind, we would be glad to discuss it with you."],
    ["team.title","People","Team"],
    ["team.lead","We edit space together.","Meet the Kumsung Engineering team behind our architecture, interior, and outdoor space design work."],
    ["gallery.title","Archive","Resources"],
    ["gallery.title","Library","Resources"],
    ["gallery.lead","Drawings and scenes will gather here.","Browse design drawings, site photos, and images of completed spaces."],
    ["services.lead","We carry out architectural design, interior design, and outdoor space. The scope is set in consultation, from layout and plan through materials and drawings.","We design buildings, interiors, and outdoor spaces. We agree on the scope with you, then develop the site layout, floor plans, materials, and drawings."],
    ["services.offeringsTitle","What we do","Design services"],
    ["services.offeringsLead","Each service starts with an agreed scope and continues as a project inquiry.","We define the scope with you based on the project’s purpose and site conditions."],
    ["services.equipmentTitle","Kinds of work","Products and technical documents"],
    ["services.equipmentLead","Houses, culture, and workplaces, held in the same sensibility.","Browse product specifications and installation and maintenance documents."],
    ["services.viewDocs","View work","View documents"],
    ["services.ctaLead","Tell us the project location, the work you need, and your preferred schedule. We will review it and explain the next step in a consultation.","Tell us where the project is located, what work you need, and when you hope to start. We’ll review your inquiry and get in touch to discuss it."],
    ["services.offerings.0.description","Layout, plans, elevations, and structure for new buildings, extensions, and alterations. For houses, workplaces, retail, and cultural buildings.","We develop site layouts, floor plans, elevations, and structural concepts for new buildings, extensions, and alterations. Our work covers homes, workplaces, retail, and cultural buildings."],
    ["services.offerings.1.description","Room layout, circulation, materials, lighting, and furniture. For offices, shops, and homes.","We plan layouts and circulation and propose materials, lighting, and furniture for offices, shops, and homes."],
    ["services.offerings.2.title","Outdoor space","Outdoor space design"],
    ["services.offerings.2.description","Courts, entries, and the ground where a building meets the street. For outdoor and in-between space on a site.","We design courtyards, entrances, and outdoor spaces that connect buildings to the street."],
    ["greeting.title","We start with what the space is for","Design begins with how a space will be used"],
    ["greeting.body","Thank you for visiting Kumsung Engineering.\nWe begin by listening to your ideas and understanding how the space will be used. Circulation, comfort, function, and appearance guide our design proposals.\nThroughout the project, we share key decisions and schedules and develop the design to suit the site.\nIf you have a project in mind, we would be glad to discuss it with you.","Based in Chennai, Kumsung Engineering designs buildings, interiors, and outdoor spaces.\nWe work on homes, workplaces, shops, and cultural facilities. We review the site and agree on the design scope with each client.\nWe plan how buildings sit on their sites, how people enter, and how each floor is laid out. For interiors, we plan lighting, furniture, and materials around how people use the space.\nWe connect courtyards and entrances to the spaces inside. As the design develops, we review layouts and drawings together and share key decisions and milestones.\nPlanning a new space? Tell us where it is, what it’s for, and when you hope to start. We’ll discuss the design work and next steps in your consultation."],
    ["company.branchIndia","Visits by appointment","Please arrange your visit in advance."],
    ["gallery.lead","Browse design drawings, site photos, and images of completed spaces.","Design drawings and site photographs document how spaces take shape."],
    ["services.lead","We design buildings, interiors, and outdoor spaces. We agree on the scope with you, then develop the site layout, floor plans, materials, and drawings.","We design buildings, factories, interiors, and outdoor spaces, and support building permit applications. We review the site and its intended use with you, then develop the layout, plans, materials, and drawings."],
    ["services.offeringsLead","We define the scope with you based on the project’s purpose and site conditions.","We define the scope of design and permitting for new buildings, extensions, and alterations based on the intended use, site conditions, and project schedule."],
    ["services.offerings.0.description","We develop site layouts, floor plans, elevations, and structural concepts for new buildings, extensions, and alterations. Our work covers homes, workplaces, retail, and cultural buildings.","We design new buildings, extensions, and alterations for homes, workplaces, commercial spaces, and cultural facilities. Site access and daylight inform the building layout, arrangement of each floor, elevations, and structural concept."],
    ["services.offerings.1.description","We plan layouts and circulation and propose materials, lighting, and furniture for offices, shops, and homes.","We study how people move through and use offices, shops, and homes. The layout, materials, lighting, and furniture are developed around the needs of each space."],
    ["services.offerings.2.description","We design courtyards, entrances, and outdoor spaces that connect buildings to the street.","We design courtyards, entrances, and pedestrian areas that connect buildings to their surroundings. We consider vehicle and pedestrian routes, surfaces, and places to gather or rest."],
  ],
} as const;

function applyCopyRevisions(block: SiteContent["ko"], locale: keyof SiteContent) {
  let changed = false;
  for (const [path, previous, revised] of copyRevisions[locale]) {
    const fields = path.split(".");
    const field = fields.pop()!;
    const parent = fields.reduce<unknown>((record, key) =>
      record && typeof record === "object" ? (record as Record<string, unknown>)[key] : undefined, block);
    if (!parent || typeof parent !== "object") continue;
    const record = parent as Record<string, unknown>;
    const value = record[field];
    if (typeof value === "string" && value.trim() === previous) {
      record[field] = revised;
      // Add the new offerings when updating the legacy service introduction.
      if (path === "services.lead" && revised === servicesCopy[locale].lead && Array.isArray(block.services?.offerings)) {
        const existing = new Set(block.services.offerings.map((item) => item.id));
        const additions = servicesCopy[locale].offerings.filter(
          (item) => (item.id === "factory-design" || item.id === "permitting") && !existing.has(item.id),
        );
        block.services.offerings.push(...additions);
      }
      changed = true;
    }
  }
  return changed;
}

export function migratePublicPlaceholders(content: SiteContent) {
  let changed = false;

  for (const locale of ["ko", "en"] as const) {
    const block = content[locale];
    if (!block) continue;

    const company = block.company;
    if (company) {
      if (visibleCompanyValue(company.founded) === "" && company.founded) {
        company.founded = "";
        changed = true;
      }
      if (visibleCompanyValue(company.employees) === "" && company.employees) {
        company.employees = "";
        changed = true;
      }
    }

    const performances = (block.performances || []).filter((row) => !isSamplePerformance(row));
    if (performances.length !== (block.performances || []).length) {
      block.performances = performances;
      changed = true;
    }

    const galleryItems = (block.gallery?.items || []).filter((item) => !isTestGalleryItem(item));
    if (block.gallery && galleryItems.length !== block.gallery.items.length) {
      block.gallery.items = galleryItems;
      changed = true;
    }

    if (applyCopyRevisions(block, locale)) changed = true;

  }

  return changed;
}

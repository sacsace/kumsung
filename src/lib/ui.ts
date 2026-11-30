import type { Locale } from "@/lib/types";

/** Fallback when Accept-Language has neither Korean nor English. */
export const DEFAULT_LOCALE: Locale = "en";
export const LOCALE_STORAGE_KEY = "kumsung_locale";

export type UiCopy = {
  nav: {
    home: string;
    about: string;
    services: string;
    company: string;
    history: string;
    performance: string;
    clients: string;
    team: string;
    gallery: string;
    contact: string;
    apply: string;
  };
  menu: string;
  studioStatement: string;
  servicesFaqTitle: string;
  servicesFaq: [string, string][];
  learnMore: string;
  aboutLabel: string;
  aboutPageLabel: string;
  aboutPageTitle: string;
  aboutPageLead: string;
  companyLabel: string;
  companyTitle: string;
  companyLead: string;
  fields: {
    legalName: string;
    founded: string;
    employees: string;
    businessType: string;
    businessItem: string;
    hqKorea: string;
    branchIndia: string;
    chennaiOffice: string;
    cin: string;
    email: string;
  };
  historyLabel: string;
  historyTitle: string;
  historyLead: string;
  performanceLabel: string;
  performanceTitle: string;
  performanceLead: string;
  performanceScope: string;
  performanceEmptyHelp: string;
  table: {
    date: string;
    details: string;
    client: string;
  };
  galleryLabel: string;
  galleryTitle: string;
  galleryLead: string;
  galleryGuide: string;
  galleryEmpty: string;
  galleryClose: string;
  teamLabel: string;
  teamTitle: string;
  teamLead: string;
  teamCollaboration: string;
  teamCeoLabel: string;
  teamMembersLabel: string;
  teamEmpty: string;
  certLabel: string;
  certTitle: string;
  certSearch: string;
  certSearchPlaceholder: string;
  certNoResults: string;
  certTotalCount: (n: number) => string;
  certResultCount: (shown: number, total: number) => string;
  certViewCard: string;
  certViewList: string;
  familyLabel: string;
  familyLead: string;
  contactLabel: string;
  contactTitle: string;
  contactLead: string;
  clientsLabel: string;
  clientsTitle: string;
  clientsLead: string;
  clientsEmpty: string;
  clientsSearch: string;
  clientsSearchPlaceholder: string;
  clientsNoResults: string;
  clientsTotalCount: (n: number) => string;
  clientsResultCount: (shown: number, total: number) => string;
  viewMore: string;
  viewMoreClients: string;
  viewMorePerformance: string;
  viewMoreTeam: string;
  viewMoreGallery: string;
  performanceEmpty: string;
  performanceSearch: string;
  performanceSearchPlaceholder: string;
  performanceNoResults: string;
  performanceTotalCount: (n: number) => string;
  performanceResultCount: (shown: number, total: number) => string;
  gallerySearch: string;
  gallerySearchPlaceholder: string;
  galleryNoResults: string;
  galleryTotalCount: (n: number) => string;
  galleryResultCount: (shown: number, total: number) => string;
  galleryViewCard: string;
  galleryViewList: string;
  contactCta: string;
  openApplyTitle: string;
  openApplyLead: string;
  openApplyCta: string;
  openApplyModalTitle: string;
  openApplyName: string;
  openApplyEmail: string;
  openApplyPhone: string;
  openApplyMessage: string;
  openApplyMessagePlaceholder: string;
  openApplyFile: string;
  openApplyFileHint: string;
  openApplySubmit: string;
  openApplySending: string;
  openApplySuccess: string;
  openApplyError: string;
  openApplyClose: string;
  openApplyFileTooLarge: string;
  openApplyFileType: string;
  contactForm: {
    name: string;
    email: string;
    phone: string;
    company: string;
    location: string;
    service: string;
    schedule: string;
    message: string;
    file: string;
    fileHint: string;
    namePlaceholder: string;
    emailPlaceholder: string;
    phonePlaceholder: string;
    companyPlaceholder: string;
    locationPlaceholder: string;
    servicePlaceholder: string;
    schedulePlaceholder: string;
    messagePlaceholder: string;
    submit: string;
    sending: string;
    success: string;
    error: string;
    fileTooLarge: string;
    fileType: string;
    stepsTitle: string;
    preparationTitle: string;
    preparation: string[];
    steps: string[];
    privacyTitle: string;
    privacyBody: string;
    privacyConsent: string;
  };
  footerTagline: string;
  footerRights: string;
  developedBy: string;
  footerAdmin: string;
  footerMvs: string;
  heroImageAlt: string;
  slidePrev: string;
  slideNext: string;
  openInMaps: string;
  viewProjects: string;
  heroDiscipline: string;
};

export const ui: Record<Locale, UiCopy> = {
  ko: {
    nav: {
      home: "홈",
      about: "회사 소개",
      services: "서비스",
      company: "회사",
      history: "연혁",
      performance: "프로젝트",
      clients: "프로젝트 문의",
      team: "구성원",
      gallery: "자료실",
      contact: "연락처",
      apply: "채용",
    },
    menu: "메뉴",
    studioStatement: "공간의 목적과 사용자의 동선을 살펴 설계 방향을 정합니다.",
    servicesFaqTitle: "서비스 관련 자주 묻는 질문",
    servicesFaq: [
      ["기존 건물의 증축이나 리모델링도 상담할 수 있나요?","가능합니다. 기존 도면과 현장 사진으로 현재 상태를 확인하고, 사용할 공간과 변경이 필요한 부분을 먼저 검토합니다."],
      ["공장 설계를 의뢰할 때 어떤 자료가 필요한가요?","대지 위치와 계획 면적, 생산 공정, 주요 설비 목록이 있으면 도움이 됩니다. 원자재가 들어오는 곳과 완제품이 나가는 곳도 알려 주세요."],
      ["인허가 업무는 언제부터 협의하나요?","사업 초기 상담에서 대지와 건축물의 용도를 확인한 뒤, 검토가 필요한 절차와 준비할 도면·서류의 범위를 정합니다."],
    ],
    learnMore: "더 알아보기",
    aboutLabel: "인사말",
    aboutPageLabel: "About",
    aboutPageTitle: "회사 소개",
    aboutPageLead: "첸나이에서 건축물과 실내외 공간을 설계합니다.",
    companyLabel: "회사 정보",
    companyTitle: "회사 개요",
    companyLead: "건축물과 공장, 실내외 공간을 설계합니다. 건물의 용도와 대지 조건을 확인한 뒤 설계 범위와 필요한 인허가 지원 업무를 협의합니다.",
    fields: {
      legalName: "법인명",
      founded: "설립일",
      employees: "임직원",
      businessType: "업종",
      businessItem: "사업 내용",
      hqKorea: "본사 (한국)",
      branchIndia: "방문 안내",
      chennaiOffice: "작업실",
      cin: "CIN",
      email: "이메일",
    },
    historyLabel: "설계 철학",
    historyTitle: "설계 철학",
    historyLead: "프로젝트를 시작할 때 적용하는 설계 원칙을 소개합니다.",
    performanceLabel: "실적",
    performanceTitle: "프로젝트",
    performanceLead: "금성엔지니어링의 프로젝트를 소개합니다. 각 항목에서 등록된 사진과 도면, 프로젝트 정보를 확인할 수 있습니다.",
    performanceScope: "수행 범위",
    performanceEmptyHelp: "새 공간을 계획하고 계신가요? 공간의 용도와 현장 조건을 알려 주시면 필요한 설계 범위를 함께 검토하겠습니다.",
    performanceEmpty: "등록된 프로젝트가 없습니다.",
    performanceSearch: "검색",
    performanceSearchPlaceholder: "프로젝트명, 수행 범위, 고객사 또는 날짜 검색",
    performanceNoResults: "검색 결과가 없습니다.",
    performanceTotalCount: (n) => `총 ${n}건`,
    performanceResultCount: (shown, total) => `검색 결과 ${shown}건 / 전체 ${total}건`,
    table: {
      date: "일자",
      details: "내용",
      client: "고객사",
    },
    galleryLabel: "자료실",
    galleryTitle: "자료실",
    galleryLead: "설계 도면과 현장 사진을 확인할 수 있습니다.",
    galleryGuide: "평면도에서는 공간의 배치와 동선을 확인할 수 있습니다. 현장 사진에는 빛이 드는 모습, 사용한 재료, 실내와 외부 공간이 이어지는 방식이 담겨 있습니다.",
    galleryEmpty: "아직 등록된 자료가 없습니다.",
    galleryClose: "닫기",
    teamLabel: "Team",
    teamTitle: "구성원",
    teamLead: "설계에 참여하는 구성원을 소개합니다.",
    teamCollaboration: "프로젝트를 시작할 때는 고객과 함께 공간의 용도, 현장 조건, 필요한 도면을 확인합니다. 설계 중에는 배치와 재료에 관한 주요 결정을 공유하고 고객의 의견을 반영합니다.",
    teamCeoLabel: "대표",
    teamMembersLabel: "팀원",
    teamEmpty: "팀원 정보는 준비 중입니다.",
    certLabel: "인증",
    certTitle: "인증 서류",
    certSearch: "검색",
    certSearchPlaceholder: "서류명 검색",
    certNoResults: "검색 결과가 없습니다.",
    certTotalCount: (n) => `총 ${n}건`,
    certResultCount: (shown, total) => `검색 결과 ${shown}건 / 전체 ${total}건`,
    certViewCard: "카드로 보기",
    certViewList: "목록으로 보기",
    familyLabel: "관계사",
    familyLead: "한국 관계사 안내입니다.",
    contactLabel: "문의",
    contactTitle: "프로젝트 문의",
    contactLead: "프로젝트 위치와 필요한 설계 업무, 희망 일정을 알려 주세요. 문의를 검토한 뒤 상담 일정을 안내해 드리겠습니다.",
    clientsLabel: "고객사",
    clientsTitle: "고객사",
    clientsLead: "금성엔지니어링과 함께한 고객사를 소개합니다.",
    clientsEmpty: "등록된 고객사가 없습니다.",
    clientsSearch: "검색",
    clientsSearchPlaceholder: "고객사명 검색",
    clientsNoResults: "검색 결과가 없습니다.",
    clientsTotalCount: (n) => `총 ${n}건`,
    clientsResultCount: (shown, total) => `검색 결과 ${shown}건 / 전체 ${total}건`,
    viewMore: "자세히 보기",
    viewMoreClients: "전체 고객사 보기",
    viewMorePerformance: "실적 더보기",
    viewMoreTeam: "팀 소개",
    viewMoreGallery: "갤러리 보기",
    contactCta: "문의 남기기",
    openApplyTitle: "상시 채용",
    openApplyLead:
      "이력서와 간단한 자기소개를 언제든 보내 주세요. 지원서를 검토한 뒤 연락드리겠습니다.",
    openApplyCta: "지원서 보내기",
    openApplyModalTitle: "지원서 보내기",
    openApplyName: "이름",
    openApplyEmail: "이메일",
    openApplyPhone: "연락처",
    openApplyMessage: "자기소개 / 지원 내용",
    openApplyMessagePlaceholder: "간단한 소개와 관심 분야를 적어 주세요.",
    openApplyFile: "이력서 첨부",
    openApplyFileHint: "PDF, DOC, DOCX (파일당 8MB 이하, 최대 3개)",
    openApplySubmit: "보내기",
    openApplySending: "전송 중…",
    openApplySuccess: "지원서가 접수되었습니다. 감사합니다.",
    openApplyError: "전송에 실패했습니다. 잠시 후 다시 시도해 주세요.",
    openApplyClose: "닫기",
    openApplyFileTooLarge: "각 파일은 8MB 이하여야 합니다.",
    openApplyFileType: "PDF, DOC, DOCX 파일만 첨부할 수 있습니다.",
    contactForm: {
      name: "이름",
      email: "이메일",
      phone: "연락처",
      company: "회사명",
      location: "프로젝트 위치",
      service: "요청 업무",
      schedule: "희망 일정",
      message: "문의 내용",
      file: "도면·현장 사진",
      fileHint: "JPG, PNG, WEBP, PDF (파일당 8MB 이하, 최대 3개)",
      namePlaceholder: "홍길동",
      emailPlaceholder: "name@example.com",
      phonePlaceholder: "+91 98765 43210",
      companyPlaceholder: "회사명을 입력하세요",
      locationPlaceholder: "도시 또는 대지 위치",
      servicePlaceholder: "예: 공장 설계, 실내 설계, 건축 인허가",
      schedulePlaceholder: "희망하는 시작 시기",
      messagePlaceholder: "문의하실 내용을 적어 주세요.",
      submit: "문의 보내기",
      sending: "전송 중…",
      success: "문의가 접수되었습니다. 내용을 검토한 뒤 연락드리겠습니다.",
      error: "전송에 실패했습니다. 잠시 후 다시 시도해 주세요.",
      fileTooLarge: "각 파일은 8MB 이하여야 합니다.",
      fileType: "JPG, PNG, WEBP, PDF 파일만 첨부할 수 있습니다.",
      stepsTitle: "문의 접수 후 절차",
      preparationTitle: "상담 전에 준비할 정보",
      preparation: [
        "프로젝트 주소나 대략적인 위치, 현재 용도와 계획 중인 용도",
        "신축·증축·리모델링 여부, 필요한 업무, 희망 시작 시기",
        "기존 도면이나 현장 사진이 있다면 첨부해 주세요. 공장이라면 주요 설비와 반입·출하 방식도 적어 주세요.",
      ],
      steps: [
        "문의 내용을 확인합니다.",
        "범위와 일정을 검토한 뒤 연락드립니다.",
        "상담에서 진행 방향을 정합니다.",
      ],
      privacyTitle: "개인정보 이용 안내",
      privacyBody:
        "이름, 이메일, 연락처, 회사명, 프로젝트 정보와 첨부 파일은 상담을 위해서만 사용합니다. 접수일부터 1년 보관 후 삭제합니다. 문의는 admin@kumsungindia.com으로 보내 주세요.",
      privacyConsent: "개인정보 수집 및 이용에 동의합니다.",
    },
    footerTagline: "건축 설계.",
    footerRights: "All rights reserved.",
    developedBy: "제작",
    footerAdmin: "관리자",
    footerMvs: "업무 시스템 MVS",
    heroImageAlt: "Kumsung Engineering Private Limited 파트너십",
    slidePrev: "이전 슬라이드",
    slideNext: "다음 슬라이드",
    openInMaps: "지도에서 보기",
    viewProjects: "프로젝트 보기",
    heroDiscipline: "공간의 목적과 사용자의 동선에서 설계를 시작합니다.",
    gallerySearch: "검색",
    gallerySearchPlaceholder: "제목, 설명 검색",
    galleryNoResults: "검색 결과가 없습니다.",
    galleryTotalCount: (n) => `총 ${n}건`,
    galleryResultCount: (shown, total) => `검색 결과 ${shown}건 / 전체 ${total}건`,
    galleryViewCard: "카드로 보기",
    galleryViewList: "목록으로 보기",
  },
  en: {
    nav: {
      home: "Home",
      about: "About",
      services: "Services",
      company: "Office",
      history: "Notes",
      performance: "Projects",
      clients: "Project inquiry",
      team: "Team",
      gallery: "Library",
      contact: "Contact details",
      apply: "Careers",
    },
    menu: "Menu",
    studioStatement: "We begin by considering what a space is for and how people move through it.",
    servicesFaqTitle: "Frequently asked questions",
    servicesFaq: [
      ["Can I ask about extending or renovating an existing building?","Yes. Existing drawings and site photos help us understand the building. We start by reviewing which spaces will be used and what needs to change."],
      ["What information is useful for a factory design inquiry?","Share the site location, approximate floor area, production process, and a list of major equipment if you have one. It also helps to know where raw materials arrive and finished goods leave."],
      ["When should we discuss building permits?","Bring up permitting during the initial consultation. The site and intended use help us identify which steps to review and which drawings and documents may be needed."],
    ],
    learnMore: "Learn more",
    aboutLabel: "Message from our director",
    aboutPageLabel: "About",
    aboutPageTitle: "About",
    aboutPageLead: "We design buildings, interiors, and outdoor spaces in Chennai.",
    companyLabel: "Company",
    companyTitle: "Company Information",
    companyLead: "We design buildings, factories, interiors, and outdoor spaces. We review how the building will be used and what the site requires before agreeing on the design scope and permit support.",
    fields: {
      legalName: "Legal name",
      founded: "Established",
      employees: "Employees",
      businessType: "Business type",
      businessItem: "Core Business",
      hqKorea: "Headquarters (Korea)",
      branchIndia: "Visiting the studio",
      chennaiOffice: "Studio",
      cin: "CIN",
      email: "Email",
    },
    historyLabel: "Approach",
    historyTitle: "How we design",
    historyLead: "The principles that guide our design work.",
    performanceLabel: "Projects",
    performanceTitle: "Projects",
    performanceLead: "Explore the work Kumsung Engineering carried out on each project. Drawings and site photos are included where available.",
    performanceScope: "Scope of work",
    performanceEmptyHelp: "Planning a new space? Share its intended use and site conditions so we can discuss the scope of work.",
    performanceEmpty: "No projects listed yet.",
    performanceSearch: "Search",
    performanceSearchPlaceholder: "Search by project name, scope, client, or date",
    performanceNoResults: "No matching results.",
    performanceTotalCount: (n) => `${n} ${n === 1 ? "project" : "projects"}`,
    performanceResultCount: (shown, total) => `${shown} of ${total} projects`,
    table: {
      date: "Date",
      details: "Project Details",
      client: "Client",
    },
    galleryLabel: "Library",
    galleryTitle: "Library",
    galleryLead: "Browse design drawings and site photos.",
    galleryGuide: "Floor plans show how rooms are arranged and how people move between them. Site photos show daylight, materials, and connections between indoor and outdoor areas.",
    galleryEmpty: "No materials have been added yet.",
    galleryClose: "Close",
    teamLabel: "Team",
    teamTitle: "Team",
    teamLead: "Meet the team behind our design work.",
    teamCollaboration: "We start by discussing how you’ll use the space, what the site requires, and which drawings you need. As the design develops, we share layout and material choices with you and incorporate your feedback.",
    teamCeoLabel: "Director",
    teamMembersLabel: "Team Members",
    teamEmpty: "Team profiles are being prepared.",
    certLabel: "Certification",
    certTitle: "Certification Documents",
    certSearch: "Search",
    certSearchPlaceholder: "Search by document title",
    certNoResults: "No matching results.",
    certTotalCount: (n) => `Total ${n}`,
    certResultCount: (shown, total) => `${shown} of ${total} results`,
    certViewCard: "Card view",
    certViewList: "List view",
    familyLabel: "Affiliated company",
    familyLead: "Learn about our affiliated company in Korea.",
    contactLabel: "Contact",
    contactTitle: "Project inquiry",
    contactLead: "Tell us where the project is located, what work you need, and when you hope to start. We’ll review your inquiry and get in touch to discuss it.",
    clientsLabel: "Clients",
    clientsTitle: "Our Clients",
    clientsLead: "Meet the clients we’ve worked with.",
    clientsEmpty: "No clients listed yet.",
    clientsSearch: "Search",
    clientsSearchPlaceholder: "Search by client name",
    clientsNoResults: "No matching results.",
    clientsTotalCount: (n) => `${n} Clients`,
    clientsResultCount: (shown, total) => `${shown} of ${total} clients`,
    viewMore: "Read More",
    viewMoreClients: "View All Clients",
    viewMorePerformance: "View All Projects",
    viewMoreTeam: "Meet Our Team",
    viewMoreGallery: "View Gallery",
    contactCta: "Contact Us",
    openApplyTitle: "Apply Now",
    openApplyLead:
      "We accept applications year-round. Send us your résumé and a brief introduction, and we’ll contact you after reviewing your application.",
    openApplyCta: "Apply Now",
    openApplyModalTitle: "Apply Now",
    openApplyName: "Name",
    openApplyEmail: "Email",
    openApplyPhone: "Phone",
    openApplyMessage: "Introduction / message",
    openApplyMessagePlaceholder: "Tell us briefly about yourself and your interests.",
    openApplyFile: "Attach resume",
    openApplyFileHint: "PDF, DOC, DOCX (up to 3 files, 8 MB each)",
    openApplySubmit: "Send",
    openApplySending: "Sending…",
    openApplySuccess: "Your application has been received. Thank you.",
    openApplyError: "Something went wrong. Please try again shortly.",
    openApplyClose: "Close",
    openApplyFileTooLarge: "Each file must be 8 MB or smaller.",
    openApplyFileType: "Only PDF, DOC, and DOCX files are allowed.",
    contactForm: {
      name: "Name",
      email: "Email",
      phone: "Phone",
      company: "Company",
      location: "Project location",
      service: "Work requested",
      schedule: "Preferred schedule",
      message: "Message",
      file: "Drawings or site photos",
      fileHint: "JPG, PNG, WEBP, PDF (up to 3 files, 8 MB each)",
      namePlaceholder: "Your name",
      emailPlaceholder: "name@example.com",
      phonePlaceholder: "+91 98765 43210",
      companyPlaceholder: "Company name",
      locationPlaceholder: "City or site",
      servicePlaceholder: "e.g. factory design, interiors, or building permits",
      schedulePlaceholder: "When you hope to start",
      messagePlaceholder: "Tell us about your inquiry.",
      submit: "Send Inquiry",
      sending: "Sending…",
      success: "Your inquiry has been received. We will reply after review.",
      error: "Failed to send. Please try again.",
      fileTooLarge: "Each file must be 8 MB or smaller.",
      fileType: "Only JPG, PNG, WEBP, and PDF files are allowed.",
      stepsTitle: "What happens after you send an inquiry",
      preparationTitle: "What to prepare for a consultation",
      preparation: [
        "Share the site address or approximate location, along with its current and planned use.",
        "Tell us if you’re planning a new building, extension, or renovation. Include the design work you need and when you hope to start.",
        "Attach any existing drawings or site photos. For factories, describe the main equipment and how materials arrive and finished goods leave.",
      ],
      steps: [
        "We confirm receipt of your inquiry.",
        "We review the scope and schedule, then contact you.",
        "We discuss next steps with you during the consultation.",
      ],
      privacyTitle: "How we use your details",
      privacyBody:
        "Your name, email, phone, company, project details, and files are used only to answer this inquiry. We keep them for one year from the day we receive them, then delete them. If you have a question, email admin@kumsungindia.com.",
      privacyConsent: "I agree to this use of my details.",
    },
    footerTagline: "Architecture.",
    footerRights: "All rights reserved.",
    developedBy: "Developed by",
    footerAdmin: "Admin Login",
    footerMvs: "MVS Work Management System",
    heroImageAlt: "Kumsung Engineering Private Limited partnership",
    slidePrev: "Previous slide",
    slideNext: "Next slide",
    openInMaps: "Open in Maps",
    viewProjects: "View projects",
    heroDiscipline: "We begin with the purpose of a space and how people move through it.",
    gallerySearch: "Search",
    gallerySearchPlaceholder: "Search by title or caption",
    galleryNoResults: "No matching results.",
    galleryTotalCount: (n) => `${n} ${n === 1 ? "resource" : "resources"}`,
    galleryResultCount: (shown, total) => `${shown} of ${total} results`,
    galleryViewCard: "Card view",
    galleryViewList: "List view",
  },
};

export function siteNav(locale: Locale) {
  return [
    { href: "/about", label: locale === "ko" ? "회사소개" : "About" },
    { href: "/services", label: locale === "ko" ? "서비스" : "Services" },
    { href: "/performance", label: locale === "ko" ? "프로젝트" : "Projects" },
    { href: "/team", label: locale === "ko" ? "구성원" : "Team" },
    { href: "/gallery", label: locale === "ko" ? "자료실" : "Resources" },
    { href: "/contact#inquiry", label: locale === "ko" ? "프로젝트 문의" : "Project inquiry" },
  ] as const;
}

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
  galleryEmpty: string;
  galleryClose: string;
  teamLabel: string;
  teamTitle: string;
  teamLead: string;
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
    learnMore: "더 알아보기",
    aboutLabel: "인사말",
    aboutPageLabel: "About",
    aboutPageTitle: "회사 소개",
    aboutPageLead: "대표 인사말, 회사 개요, 설계 방식과 인증 서류를 확인할 수 있습니다.",
    companyLabel: "회사 정보",
    companyTitle: "회사 개요",
    companyLead: "공간의 목적과 사용자의 동선에서 설계를 시작합니다.",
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
    performanceLead: "프로젝트별 수행 범위와 대표 도면·현장 사진을 확인할 수 있습니다.",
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
    galleryEmpty: "아직 등록된 자료가 없습니다.",
    galleryClose: "닫기",
    teamLabel: "Team",
    teamTitle: "구성원",
    teamLead: "설계에 참여하는 구성원을 소개합니다.",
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
    contactLead: "프로젝트 위치, 필요한 업무, 희망 일정을 알려 주세요. 내용을 검토한 뒤 상담 일정을 안내해 드리겠습니다.",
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
    viewMoreClients: "고객사 더보기",
    viewMorePerformance: "실적 더보기",
    viewMoreTeam: "팀 소개",
    viewMoreGallery: "갤러리 보기",
    contactCta: "문의 남기기",
    openApplyTitle: "상시 채용",
    openApplyLead:
      "별도의 채용 공고 없이 상시로 지원을 받고 있습니다. 이력서와 간단한 소개를 보내주시면 검토 후 연락드리겠습니다.",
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
      servicePlaceholder: "건축 설계, 실내 설계, 외부 공간",
      schedulePlaceholder: "희망하는 시작 시기",
      messagePlaceholder: "문의하실 내용을 적어 주세요.",
      submit: "문의 보내기",
      sending: "전송 중…",
      success: "문의가 접수되었습니다. 내용을 검토한 뒤 연락드리겠습니다.",
      error: "전송에 실패했습니다. 잠시 후 다시 시도해 주세요.",
      fileTooLarge: "각 파일은 8MB 이하여야 합니다.",
      fileType: "JPG, PNG, WEBP, PDF 파일만 첨부할 수 있습니다.",
      stepsTitle: "문의 접수 후 절차",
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
    learnMore: "Learn more",
    aboutLabel: "Message from our director",
    aboutPageLabel: "About",
    aboutPageTitle: "About Us",
    aboutPageLead: "Read a message from our director and learn about our company, design approach, and certifications.",
    companyLabel: "Company",
    companyTitle: "Company Information",
    companyLead: "We begin with the purpose of a space and the way people move through it.",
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
    performanceLead: "Explore project scopes, representative drawings, and site photographs.",
    performanceScope: "Scope of work",
    performanceEmptyHelp: "Planning a new space? Share its intended use and site conditions so we can discuss the scope of work.",
    performanceEmpty: "No projects listed yet.",
    performanceSearch: "Search",
    performanceSearchPlaceholder: "Search by project name, scope, client, or date",
    performanceNoResults: "No matching results.",
    performanceTotalCount: (n) => `${n} Projects`,
    performanceResultCount: (shown, total) => `${shown} of ${total} projects`,
    table: {
      date: "Date",
      details: "Project Details",
      client: "Client",
    },
    galleryLabel: "Library",
    galleryTitle: "Library",
    galleryLead: "Browse design drawings and site photos.",
    galleryEmpty: "No materials have been added yet.",
    galleryClose: "Close",
    teamLabel: "Team",
    teamTitle: "Team",
    teamLead: "Meet the team behind our design work.",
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
      servicePlaceholder: "Architectural, interior, or outdoor space design",
      schedulePlaceholder: "When you hope to start",
      messagePlaceholder: "Tell us about your inquiry.",
      submit: "Send Inquiry",
      sending: "Sending…",
      success: "Your inquiry has been received. We will reply after review.",
      error: "Failed to send. Please try again.",
      fileTooLarge: "Each file must be 8 MB or smaller.",
      fileType: "Only JPG, PNG, WEBP, and PDF files are allowed.",
      stepsTitle: "After you send",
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
    galleryTotalCount: (n) => `Total ${n}`,
    galleryResultCount: (shown, total) => `${shown} of ${total} results`,
    galleryViewCard: "Card view",
    galleryViewList: "List view",
  },
};

export function siteNav(t: UiCopy, options?: { includeTeam?: boolean }) {
  const includeTeam = options?.includeTeam !== false;
  return [
    { href: "/", label: t.nav.home },
    { href: "/about", label: t.nav.about },
    { href: "/services", label: t.nav.services },
    { href: "/performance", label: t.nav.performance },
    { href: "/team", label: t.nav.team },
    { href: "/gallery", label: t.nav.gallery },
    { href: "/contact#inquiry", label: t.nav.clients },
  ].filter((item) => includeTeam || item.href !== "/team");
}

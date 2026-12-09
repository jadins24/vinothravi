import {
  BudgetDepartmentRow,
  BudgetHighlightItem,
  BudgetPriority,
  HighlightCard,
  Language,
  NavItem,
  NewsArticle,
  TimelineEntry,
} from '../types';

export const OFFICIAL_BUDGET_PDF_URL =
  'https://agritech.tnau.ac.in/pdf/TNLA%20Agri%20Budget%202026-2027-Tamil-Final-Date%2006.08.2026.pdf';

export const IMAGES = {
  heroPaddy: '/src/assets/images/hero_paddy_delta_1796740647752.jpg',
  ministerDesk: '/src/assets/images/minister_official_desk_1796740648529.jpg',
  farmersHarvest: '/src/assets/images/farmers_delta_harvest_1796740648894.jpg',
  kumbakonamSkyline: '/src/assets/images/kumbakonam_temple_skyline_1796740651855.jpg',
  agriSeedsSoil: '/src/assets/images/agri_seeds_soil_research_1796740649618.jpg',
  budgetPresentation: '/assets/aistudio/image_73984b4a.png',
  ministerGreeting: '/assets/aistudio/image_7f5a6206.png',
  ministerAssembly: '/assets/aistudio/image_905cfa36.png',
} as const;

export interface SiteCopy {
  brandName: string;
  brandSubtitle: string;
  navItems: NavItem[];
  contactBtn: string;
  menuOpenLabel: string;
  menuCloseLabel: string;
  skipToContent: string;
  photoSwapLabel: string;
  sourcePlaceholderPrefix: string;
  sourceConfirmNote: string;
  home: {
    name: string;
    role: string;
    constituencyParty: string;
    tagline: string;
    ctaMeet: string;
    ctaSchemes: string;
    ctaContact: string;
    heroAlt: string;
    introHeading: string;
    introBody: string;
    introImageAlt: string;
    introImageCaption: string;
    communityImageAlt: string;
    communityImageCaption: string;
    highlightsHeading: string;
    highlightsSub: string;
    highlights: HighlightCard[];
    exploreLabel: string;
    ctaBannerHeading: string;
    ctaBannerSub: string;
    ctaBannerButton: string;
    budgetSnapshotHeading: string;
    budgetSnapshotSub: string;
    budgetExploreBtn: string;
    prioritiesStripHeading: string;
    supportHeading: string;
    supportSub: string;
    supportWelfareBtn: string;
    supportPortalLabel: string;
    newsHeading: string;
    newsSub: string;
    newsViewAllBtn: string;
    officesHeading: string;
    officesSub: string;
  };
  about: {
    pageTitle: string;
    heading: string;
    bio: string;
    voteStatLabel: string;
    voteStatValue: string;
    constituencyLabel: string;
    constituencyValue: string;
    timelineHeading: string;
    timeline: TimelineEntry[];
    optionalBioNote: string;
    visionHeading: string;
    visionNote: string;
    imageCaption: string;
    imageAlt: string;
  };
  department: {
    pageTitle: string;
    heading: string;
    overview: string;
    areasHeading: string;
    areasNote: string;
    institutionsHeading: string;
    institutionName: string;
    institutionDesc: string;
    contactNote: string;
    imageCaption: string;
    imageAlt: string;
  };
  budget: {
    pageTitle: string;
    pageSubtitle: string;
    overviewHeading: string;
    overviewText: string;
    overviewAlliedText: string;
    overviewSourceLabel: string;
    overviewSourceNote: string;
    totalLabel: string;
    totalAmount: string;
    capitalLabel: string;
    capitalAmount: string;
    revenueLabel: string;
    revenueAmount: string;
    publishingNote: string;
    highlightsHeading: string;
    highlightAllocations: BudgetHighlightItem[];
    departmentTableHeading: string;
    departmentTableSub: string;
    searchPlaceholder: string;
    sortDefaultLabel: string;
    sortAmountLabel: string;
    colNo: string;
    colDept: string;
    colAmount: string;
    totalRowLabel: string;
    noMatchesLabel: string;
    departments: BudgetDepartmentRow[];
    capRevHeading: string;
    capRevParticularsCol: string;
    capRevAllocationCol: string;
    capRevRows: { label: string; amount: string; isTotal?: boolean }[];
    objectivesHeading: string;
    objectives: string[];
    motto: string;
    prioritiesHeading: string;
    priorities: BudgetPriority[];
    figuresHeading: string;
    figuresReport: string;
    figuresNote: string;
    figuresSourceLabel: string;
    downloadsHeading: string;
    downloadsNote: string;
    officialPdfUrl: string;
    downloadButtonLabel: string;
    officialSourceTitle: string;
    officialSourceDetail: string;
    imageCaption: string;
    imageAlt: string;
  };
  welfare: {
    pageTitle: string;
    loanHeading: string;
    loanText: string;
    loanNote: string;
    loanSourceLabel: string;
    whitePaperHeading: string;
    whitePaperText: string;
    whitePaperNote: string;
    whitePaperSourceLabel: string;
    helpHeading: string;
    helpSteps: string[];
    faqHeading: string;
    faqNote: string;
    imageCaption: string;
    imageAlt: string;
  };
  kumbakonam: {
    pageTitle: string;
    aboutHeading: string;
    aboutParagraphs: string[];
    keyFactsHeading: string;
    keyFacts: { label: string; value: string }[];
    officeHeading: string;
    officeIntro: string;
    officeAddress: string;
    officePhoneLabel: string;
    officePhone: string;
    officeEmailLabel: string;
    officeEmail: string;
    officeMeetingNote: string;
    localWorkHeading: string;
    localWorkIntro: string;
    localWorks: {
      title: string;
      description: string;
      icon: 'canal' | 'agri' | 'road' | 'bus' | 'temple' | 'civic';
    }[];
    localWorkFooterNote: string;
    formHeading: string;
    formFields: {
      name: string;
      namePlaceholder: string;
      phone: string;
      phonePlaceholder: string;
      ward: string;
      wardPlaceholder: string;
      category: string;
      categories: string[];
      categoryHints: string[];
      details: string;
      detailsPlaceholder: string;
      requiredNote: string;
      phoneHint: string;
      charactersLabel: string;
      submit: string;
      clearForm: string;
      privacyNote: string;
      successTitle: string;
      successBody: string;
      submittedSummaryHeading: string;
      copyRef: string;
      copiedRef: string;
      sendViaEmail: string;
      sendAnother: string;
      errors: {
        nameRequired: string;
        phoneInvalid: string;
        wardRequired: string;
        detailsRequired: string;
        detailsTooShort: string;
      };
    };
    imageCaption: string;
    imageAlt: string;
  };
  news: {
    pageTitle: string;
    leadText: string;
    formatNote: string;
    items: NewsArticle[];
    sourceModalTitle: string;
    sourceModalClose: string;
  };
  contact: {
    pageTitle: string;
    formHeading: string;
    formNote: string;
    fields: {
      name: string;
      namePlaceholder: string;
      phone: string;
      phonePlaceholder: string;
      location: string;
      locationPlaceholder: string;
      topic: string;
      topics: string[];
      topicHints: string[];
      message: string;
      messagePlaceholder: string;
      requiredNote: string;
      phoneHint: string;
      charactersLabel: string;
      submit: string;
      clearForm: string;
      successTitle: string;
      successBody: string;
      submittedSummaryHeading: string;
      copyRef: string;
      copiedRef: string;
      sendViaEmail: string;
      sendAnother: string;
      errors: {
        nameRequired: string;
        phoneInvalid: string;
        locationRequired: string;
        messageRequired: string;
        messageTooShort: string;
      };
    };
    officesHeading: string;
    offices: {
      title: string;
      icon: 'map' | 'mail';
      entries: {
        label?: string;
        text: string;
        href?: string;
        phone?: string;
        phoneHref?: string;
      }[];
    }[];
  };
  footer: {
    statement: string;
    verificationNote: string;
    pagesHeading: string;
    quickConnectHeading: string;
    languageLabel: string;
  };
}

export const SITE_CONTENT: Record<Language, SiteCopy> = {
  en: {
    brandName: 'R. Vinoth',
    brandSubtitle: 'Minister for Agriculture & Farmers’ Welfare',
    navItems: [
      { id: 'home', label: 'Home', shortLabel: 'Home' },
      { id: 'about', label: 'About', shortLabel: 'About' },
      { id: 'department', label: 'Department', shortLabel: 'Department' },
      { id: 'budget', label: 'Agriculture Budget 2026-27', shortLabel: 'Budget 2026-27' },
      { id: 'welfare', label: 'Farmer Welfare', shortLabel: 'Welfare' },
      { id: 'kumbakonam', label: 'Kumbakonam', shortLabel: 'Kumbakonam' },
      { id: 'news', label: 'News', shortLabel: 'News' },
    ],
    contactBtn: 'Contact',
    menuOpenLabel: 'Open navigation menu',
    menuCloseLabel: 'Close navigation menu',
    skipToContent: 'Skip to main content',
    photoSwapLabel: '[Placeholder photo — replace with approved official photograph]',
    sourcePlaceholderPrefix: 'Source:',
    sourceConfirmNote: '[Link dated official press release or verified news report before publishing]',
    home: {
      name: 'R. Vinoth',
      role: 'Minister for Agriculture and Farmers’ Welfare, Government of Tamil Nadu',
      constituencyParty: 'MLA, Kumbakonam | Tamilaga Vettri Kazhagam',
      tagline: '“Standing with Tamil Nadu’s farmers.”',
      ctaMeet: 'Meet the Minister',
      ctaSchemes: 'Farmer Schemes',
      ctaContact: 'Contact',
      heroAlt: 'Green irrigated paddy fields across the Cauvery delta at sunrise',
      introHeading: 'Serving Tamil Nadu’s Agricultural Community',
      introBody:
        'Elected from Kumbakonam in 2026, R. Vinoth leads the state’s Agriculture and Farmers’ Welfare Department. This site shares his work, the government’s farm programmes, and ways for farmers to reach his office.',
      introImageAlt:
        'Minister R. Vinoth with Chief Minister C. Joseph Vijay presenting a floral bouquet',
      introImageCaption:
        'Minister R. Vinoth with Chief Minister C. Joseph Vijay.',
      communityImageAlt:
        'Minister R. Vinoth wearing a green shawl addressing the Tamil Nadu Legislative Assembly',
      communityImageCaption:
        'Minister R. Vinoth speaking in the Tamil Nadu Legislative Assembly on agriculture and farmers’ welfare.',
      highlightsHeading: 'Key Priorities and Initiatives',
      highlightsSub: 'Core focus areas across the state portfolio and Kumbakonam constituency.',
      highlights: [
        {
          id: 'budget',
          title: 'Agriculture Budget 2026-27',
          description: 'The government’s first dedicated agriculture budget.',
          icon: 'budget',
          imageAlt: 'Paddy seeds, millets, pulses, and soil health samples displayed in the field',
        },
        {
          id: 'welfare',
          title: 'Crop Loan Waiver',
          description: 'Relief for marginal farmers with cooperative bank loans.',
          icon: 'waiver',
          imageAlt: 'Tamil Nadu farmers tending young green paddy crops in flooded delta fields',
        },
        {
          id: 'kumbakonam',
          title: 'Kumbakonam',
          description: 'Work for the people of his constituency.',
          icon: 'kumbakonam',
          imageAlt: 'Kumbakonam temple skyline surrounded by palm groves and green rice fields',
        },
      ],
      exploreLabel: 'Read more',
      ctaBannerHeading: 'Have a farm issue? Write to the Minister’s office.',
      ctaBannerSub:
        'Farmers and residents can submit questions on crop loans, seeds, irrigation, or subsidies directly.',
      ctaBannerButton: 'Contact the Office',
      budgetSnapshotHeading: 'Agriculture Budget 2026–27 at a Glance',
      budgetSnapshotSub:
        'Combined Revised Budget Estimate (RBE) across Tamil Nadu Agriculture and Allied Sectors.',
      budgetExploreBtn: 'View All 20 Departments',
      prioritiesStripHeading: 'Five Core Budget Mission Priorities',
      supportHeading: 'How Farmers Can Get Support',
      supportSub:
        'Simple steps to apply for crop loan relief, quality seed subsidies, and block extension services.',
      supportWelfareBtn: 'Explore Farmer Welfare',
      supportPortalLabel: 'Visit tnagrisnet.tn.gov.in',
      newsHeading: 'Latest Announcements',
      newsSub: 'Dated official milestones and updates from the Minister’s office.',
      newsViewAllBtn: 'View All Updates',
      officesHeading: 'Offices & Official Channels',
      officesSub:
        'Direct phone lines and addresses for Chennai Secretariat, the Agriculture Directorate, and Kumbakonam.',
    },
    about: {
      pageTitle: 'About',
      heading: 'R. Vinoth',
      bio: 'R. Vinoth is from Kumbakonam in Thanjavur district. He contested the 2026 Tamil Nadu Assembly election as a candidate of the Tamilaga Vettri Kazhagam (TVK) and won the Kumbakonam seat with 78,650 votes. It was one of the closest contests of the election. After the election he joined the Council of Ministers as Minister for Agriculture and Farmers’ Welfare in Chief Minister Vijay’s government.',
      voteStatLabel: '2026 Assembly Election Votes',
      voteStatValue: '78,650',
      constituencyLabel: 'Home Constituency',
      constituencyValue: 'Kumbakonam, Thanjavur',
      timelineHeading: 'Journey',
      timeline: [
        {
          date: '2025',
          title: 'Public Outreach in the Delta',
          detail: 'Took part in TVK’s public outreach in Kumbakonam and nearby delta areas.',
        },
        {
          date: 'April 2026',
          title: 'Constituency Nomination',
          detail: 'Named TVK’s candidate for Kumbakonam.',
        },
        {
          date: 'May 2026',
          title: 'Election & Ministerial Charge',
          detail: 'Won the seat and took charge as Agriculture Minister.',
        },
        {
          date: 'June 2026',
          title: 'Constituency Office Inauguration',
          detail: 'Opened his MLA office in Kumbakonam.',
        },
        {
          date: 'August 2026',
          title: 'First Agriculture Budget',
          detail: 'Presented the Agriculture Budget for 2026-27.',
        },
      ],
      optionalBioNote:
        '[Add if he wishes: education, early life, work before politics, family, why he entered public service.]',
      visionHeading: 'Vision Statement',
      visionNote:
        '[Vision statement: one or two sentences in his own words about farmers and agriculture. Do not publish invented quotes.]',
      imageCaption: 'Official office workspace representation — Kumbakonam & Chennai.',
      imageAlt: 'Sunlit agricultural ministry office desk with policy folders and golden paddy stalks',
    },
    department: {
      pageTitle: 'Department and Responsibilities',
      heading: 'Department of Agriculture and Farmers’ Welfare',
      overview:
        'The department supports farmers across Tamil Nadu through crop production, seed supply, soil health, farm technology and welfare programmes.',
      areasHeading: 'Areas under the Minister',
      areasNote:
        '[Confirm the exact list from the official portfolio notification. Typically this includes agriculture extension, seeds and inputs, soil and water conservation, and farmer support schemes.]',
      institutionsHeading: 'Related Institutions',
      institutionName: 'Tamil Nadu Agricultural University (TNAU), Coimbatore',
      institutionDesc:
        'Tamil Nadu Agricultural University (TNAU), Coimbatore, which handles agricultural education and research.',
      contactNote:
        'Directorate: 1, Wallaja Road, PWD Estate, Chepauk, Chennai – 600005 · Phone: 044-28583323 · Email: agrisec@tn.gov.in · Portal: tnagrisnet.tn.gov.in',
      imageCaption: 'Seeds, millets, pulses, and soil health sampling for state agronomy.',
      imageAlt: 'Paddy seeds, millets, pulses, and soil samples prepared for agricultural research',
    },
    budget: {
      pageTitle: 'Agriculture Budget 2026-27',
      pageSubtitle:
        'Tamil Nadu Agriculture & Allied Sectors Budget 2026–2027 · Department-wise Budget Allocation | Revised Budget Estimate (RBE)',
      overviewHeading: 'Overview',
      overviewText:
        'On August 6, 2026, Minister Vinoth presented the TVK government’s first dedicated Agriculture Budget in the Legislative Assembly, a day after the general budget.',
      overviewAlliedText:
        'For 2026–2027, a combined allocation of ₹58,374.09 crore has been earmarked across Agriculture and Allied Sectors to strengthen farmer livelihoods, boost productivity, promote modern farm technology, and support allied rural industries.',
      overviewSourceLabel: 'Official Source: Tamil Nadu Agriculture Budget 2026–2027 – Tamil PDF (Annexure, pages 94–95)',
      overviewSourceNote: 'TNAU Agritech Portal · Published Aug 6, 2026',
      totalLabel: 'Total Budget Allocation',
      totalAmount: '₹58,374.09 Cr',
      capitalLabel: 'Capital Expenditure',
      capitalAmount: '₹8,689.05 Cr',
      revenueLabel: 'Revenue Expenditure',
      revenueAmount: '₹49,685.04 Cr',
      publishingNote:
        'Website publishing note: The ₹58,374.09 crore figure represents the combined Agriculture and Allied Sectors allocation (RBE 2026–2027), not the standalone Agriculture Department budget.',
      highlightsHeading: 'Important Allocations for Website Highlights',
      highlightAllocations: [
        { label: 'Agriculture Department', amount: '₹11,113.15 Cr' },
        { label: 'Horticulture', amount: '₹1,777.36 Cr' },
        { label: 'Canal Restoration', amount: '₹4,025.63 Cr' },
        { label: 'Civil Supplies – Paddy Procurement', amount: '₹14,018.65 Cr' },
        { label: 'Rural Development', amount: '₹18,103.03 Cr' },
      ],
      departmentTableHeading: '1. Department-wise Allocation (RBE 2026–2027)',
      departmentTableSub: 'Amounts in ₹ crore. Rounded to two decimal places.',
      searchPlaceholder: 'Filter departments...',
      sortDefaultLabel: 'Order (1–20)',
      sortAmountLabel: 'Highest Allocation',
      colNo: 'No.',
      colDept: 'Department',
      colAmount: 'Allocation (₹ Cr)',
      totalRowLabel: 'TOTAL',
      noMatchesLabel: 'No matching departments found.',
      departments: [
        { no: 1, department: 'Agriculture Department', amount: 11113.15, formattedAmount: '11,113.15' },
        { no: 2, department: 'Horticulture & Plantation Crops', amount: 1777.36, formattedAmount: '1,777.36' },
        { no: 3, department: 'Agricultural Engineering', amount: 623.33, formattedAmount: '623.33' },
        { no: 4, department: 'Agricultural Marketing & Agri Business', amount: 322.69, formattedAmount: '322.69' },
        { no: 5, department: 'Tamil Nadu Agricultural University', amount: 781.79, formattedAmount: '781.79' },
        { no: 6, department: 'Seed & Organic Certification', amount: 78.41, formattedAmount: '78.41' },
        { no: 7, department: 'Directorate of Sugar', amount: 261.74, formattedAmount: '261.74' },
        { no: 8, department: 'Animal Husbandry', amount: 1582.57, formattedAmount: '1,582.57' },
        { no: 9, department: 'Dairy Development', amount: 850.31, formattedAmount: '850.31' },
        { no: 10, department: 'Fisheries Department', amount: 1536.0, formattedAmount: '1,536.00' },
        { no: 11, department: 'Tamil Nadu Veterinary & Animal Sciences University', amount: 397.74, formattedAmount: '397.74' },
        { no: 12, department: 'Tamil Nadu Fisheries University', amount: 50.86, formattedAmount: '50.86' },
        { no: 13, department: 'Cooperation (Crop Loans)', amount: 701.49, formattedAmount: '701.49' },
        { no: 14, department: 'Civil Supplies (Paddy Procurement)', amount: 14018.65, formattedAmount: '14,018.65' },
        { no: 15, department: 'Rural Development & Panchayat', amount: 18103.03, formattedAmount: '18,103.03' },
        { no: 16, department: 'Food Processing', amount: 183.79, formattedAmount: '183.79' },
        { no: 17, department: 'Sericulture', amount: 102.99, formattedAmount: '102.99' },
        { no: 18, department: 'Forestry', amount: 1531.38, formattedAmount: '1,531.38' },
        { no: 19, department: 'Revenue (Crop Damage & Uzhavar Pathukappu)', amount: 331.17, formattedAmount: '331.17' },
        { no: 20, department: 'Canal Restoration', amount: 4025.63, formattedAmount: '4,025.63' },
      ],
      capRevHeading: '2. Capital and Revenue Expenditure',
      capRevParticularsCol: 'Particulars',
      capRevAllocationCol: 'Allocation (₹ Cr)',
      capRevRows: [
        { label: 'Capital', amount: '8,689.05' },
        { label: 'Revenue', amount: '49,685.04' },
        { label: 'Grand Total', amount: '58,374.09', isTotal: true },
      ],
      objectivesHeading: 'Key Government Objectives',
      objectives: [
        'Increasing farmers’ income and household livelihood security.',
        'Enhancing agricultural production and overall farm productivity.',
        'Promoting modern agricultural machinery and drone technology.',
        'Improving water resource management and irrigation infrastructure.',
        'Ensuring timely availability of quality seeds and farm inputs.',
        'Strengthening Farmer Producer Organisations (FPOs).',
        'Expanding agricultural value addition and market access.',
        'Encouraging organic farming and sustainable agricultural practices.',
        'Developing animal husbandry, dairy development, and fisheries sectors.',
      ],
      motto: 'Farmers’ Welfare – Agricultural Growth – Prosperous Tamil Nadu!',
      prioritiesHeading: 'Priority Areas',
      priorities: [
        {
          title: 'Soil conservation and health',
          description: 'Missions to protect and restore soil fertility.',
          icon: 'soil',
        },
        {
          title: 'AI-powered farmer services',
          description: 'A digital app and advisory services for farmers.',
          icon: 'ai',
        },
        {
          title: 'Millets',
          description: 'Promoting millet cultivation.',
          icon: 'millet',
        },
        {
          title: 'Pulses and oilseeds',
          description: 'Working towards self-sufficiency.',
          icon: 'pulses',
        },
        {
          title: 'Quality seed',
          description: 'Subsidies for quality paddy seed.',
          icon: 'seed',
        },
      ],
      figuresHeading: 'Key Figures & Verification',
      figuresReport: 'Reports mention a Rs 600 crore mission.',
      figuresNote:
        '[Confirm what it covers and the other sub-scheme allocations from the official budget speech before publishing any standalone scheme number.]',
      figuresSourceLabel: 'Source (Budget Speech 2026-27)',
      downloadsHeading: 'Official Source & Downloads',
      downloadsNote:
        'Direct official Tamil Nadu Legislative Assembly Agriculture Budget 2026–2027 Tamil PDF (includes Annexure tables on pages 94–95).',
      officialPdfUrl: OFFICIAL_BUDGET_PDF_URL,
      downloadButtonLabel: 'Open Official Tamil Budget PDF (06.08.2026)',
      officialSourceTitle: 'Official Budget Source',
      officialSourceDetail:
        'Tamil Nadu Agriculture Budget 2026–2027 – Tamil PDF (Annexure, pages 94–95) · TNAU Agritech Portal',
      imageCaption:
        'Secretariat, Aug 6, 2026: Minister R. Vinoth meets Chief Minister C. Joseph Vijay with the Tamil Nadu Agriculture Budget 2026–2027 folder prior to presenting it in the Legislative Assembly.',
      imageAlt:
        'Agriculture Minister R. Vinoth and Chief Minister C. Joseph Vijay holding the yellow Tamil Nadu Agriculture Budget 2026–2027 folder at the Secretariat on August 6, 2026',
    },
    welfare: {
      pageTitle: 'Farmer Welfare',
      loanHeading: 'Crop Loan Waiver',
      loanText:
        'On May 25, 2026, Chief Minister Vijay announced a waiver of crop loans up to Rs 50,000 for marginal farmers who borrowed from cooperative banks. The Minister has said a further announcement on a complete waiver is expected.',
      loanNote: '[Update when final.]',
      loanSourceLabel: 'Source (May 25, 2026 Announcement)',
      whitePaperHeading: 'Farm Sector White Paper',
      whitePaperText:
        'The Minister has said the government will release a White Paper on the farm sector.',
      whitePaperNote: '[Add link when published.]',
      whitePaperSourceLabel: 'Source (June 26, 2026 Statement)',
      helpHeading: 'How Farmers Can Get Help',
      helpSteps: [
        'Visit your local Agriculture Extension Centre.',
        'Carry your land records and Aadhaar. [Confirm per scheme.]',
        'Contact your block agriculture officer.',
        'Write to the Minister’s office via the Contact page.',
      ],
      faqHeading: 'Frequently Asked Questions',
      faqNote:
        '[FAQ: add 5 to 6 questions from the official scheme guidelines: eligibility, documents, deadlines.]',
      imageCaption: 'Cultivators in the Cauvery delta during morning planting and weeding.',
      imageAlt: 'Tamil Nadu farmers tending young green paddy shoots in flooded delta fields',
    },
    kumbakonam: {
      pageTitle: 'Kumbakonam (Constituency)',
      aboutHeading: 'About the Constituency',
      aboutParagraphs: [
        'Kumbakonam Assembly Constituency (No. 171) is located in Thanjavur district in the heart of the Cauvery Delta. It is one of Tamil Nadu’s most culturally significant constituencies, known as the “Temple Town” of South India.',
        'The constituency covers the historic town of Kumbakonam and surrounding agrarian villages. It is famous for its ancient temples (including Adi Kumbeswarar, Sarangapani, Nageswarar and Oppiliappan), the Mahamaham festival held once every 12 years, silk weaving, brassware, and fertile paddy fields irrigated by Cauvery canals.',
      ],
      keyFactsHeading: 'Key Facts',
      keyFacts: [
        { label: 'District', value: 'Thanjavur' },
        { label: 'Lok Sabha Constituency', value: 'Mayiladuthurai' },
        { label: 'Total Electors (2026)', value: '2,54,383' },
        { label: 'Reservation', value: 'General' },
        { label: 'Current MLA', value: 'R. Vinoth (Tamilaga Vettri Kazhagam)' },
      ],
      officeHeading: 'MLA Office',
      officeIntro: 'The MLA office functions from the following address (opened June 26, 2026):',
      officeAddress: 'No. 6/6A, Varagakulam Street, Kumbakonam, Thanjavur District – 612001',
      officePhoneLabel: 'Phone',
      officePhone: '+91 63820 10408',
      officeEmailLabel: 'Email',
      officeEmail: 'mlakumbakonam@tn.gov.in',
      officeMeetingNote:
        'Public meeting hours are held regularly. Citizens are requested to check the latest timings through the office or the contact form below.',
      localWorkHeading: 'Local Work',
      localWorkIntro:
        'Since assuming office in 2026, the following works and initiatives have been taken up in the constituency:',
      localWorks: [
        {
          title: 'Irrigation & Canals',
          description:
            'Canal desilting works restarted after several decades (including Thepperumanallur / Mori Canal). Regular inspection of Cauvery canal systems.',
          icon: 'canal',
        },
        {
          title: 'Agriculture Support',
          description:
            'Distribution of farm machinery under subsidy schemes, Soil Fertility Mission inauguration at Palayar village, and facilitation of crop loss assessment for Delta farmers.',
          icon: 'agri',
        },
        {
          title: 'Roads & Civic Infrastructure',
          description:
            'Field inspections in villages such as Koranattu Karuppur – Natham for long-pending road works and drinking water facilities. Orders issued for estimates and early execution.',
          icon: 'road',
        },
        {
          title: 'Public Transport',
          description:
            'Inauguration of multiple new bus services from Kumbakonam bus stand to improve connectivity for students, women and general public.',
          icon: 'bus',
        },
        {
          title: 'Temple & Festival Preparedness',
          description:
            'Inspection and acceleration of works related to Mahamaham festival, including Yatri Nivas construction near Nageswaran Temple and renovation of Sarangapani Temple.',
          icon: 'temple',
        },
        {
          title: 'Civic Amenities',
          description:
            'Directives to open locked municipal zonal offices and review of drainage and monsoon preparedness across the town.',
          icon: 'civic',
        },
      ],
      localWorkFooterNote:
        'Citizens can submit requests related to any of the above through the form below.',
      formHeading: 'Citizen Request Form',
      formFields: {
        name: 'Name',
        namePlaceholder: 'Enter your full name',
        phone: 'Phone',
        phonePlaceholder: '10-digit mobile number',
        ward: 'Village or Ward',
        wardPlaceholder: 'Enter your village, panchayat, or municipal ward',
        category: 'Issue Category',
        categories: [
          'Irrigation & Canals',
          'Agriculture & Seeds',
          'Roads & Civic Works',
          'Drinking Water',
          'Public Grievance / Other',
        ],
        categoryHints: [
          'Mention the canal, sluice, drainage channel, or village waterbody requiring attention.',
          'Specify the crop variety, cooperative/extension centre, or agricultural input needed.',
          'Include street name, municipal ward/panchayat, and nearby landmark.',
          'Note the ward, street, or overhead tank / pipeline issue and how long it has persisted.',
          'Provide clear details, dates, or any earlier petition reference if applicable.',
        ],
        details: 'Details',
        detailsPlaceholder: 'Describe your constituency request clearly',
        requiredNote: 'All fields marked with * are required.',
        phoneHint: '10 digits · used only for constituency follow-up',
        charactersLabel: 'characters',
        submit: 'Submit Request',
        clearForm: 'Clear',
        privacyNote: 'Your details are used only to respond to your request.',
        successTitle: 'Citizen request recorded',
        successBody:
          'Thank you. Your request for Kumbakonam constituency has been logged for review by the MLA office. Save your reference ID below or email a copy directly.',
        submittedSummaryHeading: 'Submitted request summary',
        copyRef: 'Copy Reference',
        copiedRef: 'Copied',
        sendViaEmail: 'Open in Email App',
        sendAnother: 'Submit another request',
        errors: {
          nameRequired: 'Please enter your name.',
          phoneInvalid: 'Please enter a valid 10-digit mobile number.',
          wardRequired: 'Please specify your village or ward.',
          detailsRequired: 'Please enter details about your request.',
          detailsTooShort: 'Please provide at least 15 characters so the MLA office can assist you.',
        },
      },
      imageCaption: 'Kumbakonam temple skyline surrounded by delta paddy fields.',
      imageAlt: 'Golden hour view of Kumbakonam temple towers surrounded by palm groves and green rice fields',
    },
    news: {
      pageTitle: 'News and Updates',
      leadText:
        'Verified public milestones and announcements from the Minister’s office and the Department of Agriculture.',
      formatNote:
        '[Format per item: Date | Headline | 2-line summary | Source link. Link to the official press release or a reputable news report for each.]',
      items: [
        {
          id: 'budget-2026',
          date: 'Aug 6, 2026',
          headline: 'TVK government presents first Agriculture Budget',
          summary:
            'Minister R. Vinoth presented Tamil Nadu’s dedicated Agriculture Budget for 2026-27 in the Legislative Assembly, highlighting soil health, AI farmer advisory services, millets, pulses, and paddy seed subsidies.',
          sourceLabel: 'Official Tamil Budget PDF (TNAU Agritech Portal)',
          sourceUrl: OFFICIAL_BUDGET_PDF_URL,
          sourceNote:
            'Official Tamil Nadu Legislative Assembly Agriculture Budget 2026–2027 Tamil PDF (06.08.2026) hosted on TNAU Agritech Portal.',
        },
        {
          id: 'mla-office-whitepaper',
          date: 'June 26, 2026',
          headline:
            'Minister inaugurates his Kumbakonam MLA office and announces a farm sector White Paper',
          summary:
            'R. Vinoth formally opened his constituency office in Kumbakonam to hear local grievances and stated that the government will publish a White Paper on the state’s agricultural sector.',
          sourceLabel: 'Official Press Release / News Report',
          sourceNote:
            '[Attach verified link to the June 26, 2026 Kumbakonam office inauguration report before publishing.]',
        },
        {
          id: 'crop-loan-waiver',
          date: 'May 25, 2026',
          headline: 'Crop loan waiver announced for marginal farmers',
          summary:
            'Chief Minister Vijay announced a waiver of cooperative bank crop loans up to Rs 50,000 for marginal farmers, with the Agriculture Minister indicating further announcements on a complete waiver.',
          sourceLabel: 'Official Press Release / News Report',
          sourceNote:
            '[Attach verified link to the May 25, 2026 government order or official press announcement before publishing.]',
        },
      ],
      sourceModalTitle: 'Source Verification Note',
      sourceModalClose: 'Close',
    },
    contact: {
      pageTitle: 'Contact',
      formHeading: 'Write to the Minister',
      formNote: '“Your details are used only to respond to your request.”',
      fields: {
        name: 'Name',
        namePlaceholder: 'Your full name',
        phone: 'Phone',
        phonePlaceholder: '10-digit mobile number',
        location: 'District / Village',
        locationPlaceholder: 'e.g., Thanjavur / Papanasam',
        topic: 'Topic',
        topics: ['Loan', 'Seed', 'Water', 'Subsidy', 'Other'],
        topicHints: [
          'Include your cooperative bank/society name or loan passbook details if relevant.',
          'Mention the crop variety, block/extension centre, or seed requirement.',
          'Specify the canal, tank, sluice, or irrigation area affected.',
          'Note the scheme name or agricultural input subsidy you are enquiring about.',
          'Share any relevant dates, office reference, or block details.',
        ],
        message: 'Message',
        messagePlaceholder: 'Share details of your farm issue or enquiry',
        requiredNote: 'All fields marked with * are required.',
        phoneHint: '10 digits · used only for follow-up',
        charactersLabel: 'characters',
        submit: 'Send Message',
        clearForm: 'Clear',
        successTitle: 'Message recorded for review',
        successBody:
          'Thank you for writing to the office of the Minister for Agriculture and Farmers’ Welfare. Save your reference number below or send a copy directly via email.',
        submittedSummaryHeading: 'Submitted details',
        copyRef: 'Copy Reference',
        copiedRef: 'Copied',
        sendViaEmail: 'Open in Email App',
        sendAnother: 'Write another message',
        errors: {
          nameRequired: 'Please enter your name.',
          phoneInvalid: 'Please enter a valid 10-digit mobile number.',
          locationRequired: 'Please enter your district or village.',
          messageRequired: 'Please write your message before sending.',
          messageTooShort: 'Please provide at least 15 characters so the office can assist you.',
        },
      },
      officesHeading: 'Offices and Channels',
      offices: [
        {
          title: 'Chennai (Secretariat & Department Headquarters)',
          icon: 'map',
          entries: [
            {
              label: 'Secretariat Office',
              text: 'Office of the Hon’ble Minister for Agriculture & Farmers’ Welfare, Secretariat, Fort St. George, Chennai – 600009',
              phone: '044-25670979',
              phoneHref: 'tel:04425670979',
            },
            {
              label: 'Department Directorate',
              text: 'Department of Agriculture – Farmers Welfare, 1, Wallaja Road, PWD Estate, Chepauk, Chennai – 600005',
              phone: '044-28583323',
              phoneHref: 'tel:04428583323',
            },
          ],
        },
        {
          title: 'Kumbakonam MLA Office',
          icon: 'map',
          entries: [
            {
              label: 'Address',
              text: 'No. 6/6A, Varagakulam Street, Kumbakonam, Thanjavur District – 612001',
            },
            {
              label: 'Phone',
              text: '+91 63820 10408',
              href: 'tel:+916382010408',
            },
          ],
        },
        {
          title: 'Official Digital Channels',
          icon: 'mail',
          entries: [
            {
              label: 'Official MLA Email',
              text: 'mlakumbakonam@tn.gov.in',
              href: 'mailto:mlakumbakonam@tn.gov.in',
            },
            {
              label: 'Department Secretary Email',
              text: 'agrisec@tn.gov.in (for official agriculture department correspondence)',
              href: 'mailto:agrisec@tn.gov.in',
            },
            {
              label: 'X (Twitter)',
              text: '@vinothravi11',
              href: 'https://x.com/vinothravi11',
            },
            {
              label: 'Instagram',
              text: '@vinoth_ravii',
              href: 'https://instagram.com/vinoth_ravii',
            },
            {
              label: 'Facebook',
              text: 'Vinoth Ravi',
            },
            {
              label: 'Department Portal',
              text: 'tnagrisnet.tn.gov.in',
              href: 'https://tnagrisnet.tn.gov.in',
            },
          ],
        },
      ],
    },
    footer: {
      statement:
        'Official profile of R. Vinoth, Minister for Agriculture and Farmers’ Welfare, Government of Tamil Nadu.',
      verificationNote: '[State clearly whether the site is run by his office or not.]',
      pagesHeading: 'Pages',
      quickConnectHeading: 'Offices & Language',
      languageLabel: 'Language',
    },
  },
  ta: {
    brandName: 'ஆர். வினோத்',
    brandSubtitle: 'வேளாண்மை மற்றும் உழவர் நலத்துறை அமைச்சர்',
    navItems: [
      { id: 'home', label: 'முகப்பு', shortLabel: 'முகப்பு' },
      { id: 'about', label: 'அறிமுகம்', shortLabel: 'அறிமுகம்' },
      { id: 'department', label: 'துறை மற்றும் பொறுப்புகள்', shortLabel: 'துறை' },
      { id: 'budget', label: 'வேளாண் நிதிநிலை அறிக்கை 2026-27', shortLabel: 'நிதிநிலை 2026-27' },
      { id: 'welfare', label: 'உழவர் நலன்', shortLabel: 'உழவர் நலன்' },
      { id: 'kumbakonam', label: 'கும்பகோணம்', shortLabel: 'கும்பகோணம்' },
      { id: 'news', label: 'செய்திகள்', shortLabel: 'செய்திகள்' },
    ],
    contactBtn: 'தொடர்புக்கு',
    menuOpenLabel: 'வழிசெலுத்தல் மெனுவைத் திறக்கவும்',
    menuCloseLabel: 'வழிசெலுத்தல் மெனுவை மூடவும்',
    skipToContent: 'முதன்மை உள்ளடக்கத்திற்குச் செல்லவும்',
    photoSwapLabel: '[மாதிரிப் படம் — அங்கீகரிக்கப்பட்ட அதிகாரப்பூர்வ புகைப்படத்தை மாற்றவும்]',
    sourcePlaceholderPrefix: 'ஆதாரம்:',
    sourceConfirmNote: '[வெளியிடுவதற்கு முன் தேதியிட்ட அதிகாரப்பூர்வ செய்திக்குறிப்பு அல்லது நம்பகமான செய்தி இணைப்பைச் சேர்க்கவும்]',
    home: {
      name: 'ஆர். வினோத்',
      role: 'வேளாண்மை மற்றும் உழவர் நலத்துறை அமைச்சர், தமிழ்நாடு அரசு',
      constituencyParty: 'சட்டமன்ற உறுப்பினர், கும்பகோணம் | தமிழக வெற்றிக் கழகம்',
      tagline: '“தமிழ்நாட்டு உழவர்களுடன் உறுதியாக நிற்போம்.”',
      ctaMeet: 'அமைச்சரை அறிக',
      ctaSchemes: 'உழவர் திட்டங்கள்',
      ctaContact: 'தொடர்புக்கு',
      heroAlt: 'அதிகாலை நேரத்தில் காவிரி டெல்டாவில் பசுமையான நெல் வயல்கள்',
      introHeading: 'தமிழ்நாட்டு உழவர்களின் நலனுக்காக',
      introBody:
        '2026-இல் கும்பகோணம் தொகுதியில் தேர்ந்தெடுக்கப்பட்ட ஆர். வினோத், மாநிலத்தின் வேளாண்மை மற்றும் உழவர் நலத்துறையை வழிநடத்துகிறார். அவரது பணிகள், அரசின் வேளாண் திட்டங்கள், உழவர்கள் அவரது அலுவலகத்தைத் தொடர்புகொள்ளும் வழிகள் ஆகியவற்றை இந்த இணையதளம் பகிர்கிறது.',
      introImageAlt:
        'முதலமைச்சர் ச. ஜோசப் விஜய் அவர்களுடன் அமைச்சர் ஆர். வினோத் மலர்க்கொத்து வழங்கும் காட்சி',
      introImageCaption:
        'முதலமைச்சர் ச. ஜோசப் விஜய் அவர்களுடன் அமைச்சர் ஆர். வினோத்.',
      communityImageAlt:
        'பச்சைத் துண்டு அணிந்து தமிழ்நாடு சட்டமன்றப் பேரவையில் உரையாற்றும் அமைச்சர் ஆர். வினோத்',
      communityImageCaption:
        'தமிழ்நாடு சட்டமன்றப் பேரவையில் வேளாண்மை மற்றும் உழவர் நலன் குறித்து உரையாற்றும் அமைச்சர் ஆர். வினோத்.',
      highlightsHeading: 'முக்கியத் திட்டங்களும் முன்னுரிமைகளும்',
      highlightsSub: 'மாநில வேளாண் துறைப் பணிகள் மற்றும் கும்பகோணம் தொகுதிச் செயல்பாடுகள்.',
      highlights: [
        {
          id: 'budget',
          title: 'வேளாண் நிதிநிலை அறிக்கை 2026-27',
          description: 'அரசின் முதல் தனி வேளாண் நிதிநிலை அறிக்கை.',
          icon: 'budget',
          imageAlt: 'வேளாண் ஆராய்ச்சிக்காக வைக்கப்பட்ட நெல் விதைகள், சிறுதானியங்கள், பயறுகள் மற்றும் மண் மாதிரிகள்',
        },
        {
          id: 'welfare',
          title: 'பயிர்க்கடன் தள்ளுபடி',
          description: 'கூட்டுறவு வங்கிக் கடன் பெற்ற சிறு, குறு விவசாயிகளுக்கான நிவாரணம்.',
          icon: 'waiver',
          imageAlt: 'காவிரி டெல்டா பசுமையான நெல் வயல்களில் பணியாற்றும் தமிழ்நாடு உழவர்கள்',
        },
        {
          id: 'kumbakonam',
          title: 'கும்பகோணம்',
          description: 'தொகுதி மக்களுக்கான பணிகள்.',
          icon: 'kumbakonam',
          imageAlt: 'பசுமை வயல்களும் கோயில் கோபுரங்களும் சூழ்ந்த கும்பகோணம் காட்சி',
        },
      ],
      exploreLabel: 'மேலும் படிக்க',
      ctaBannerHeading: 'வேளாண் பிரச்சனை உள்ளதா? அமைச்சரின் அலுவலகத்திற்கு எழுதுங்கள்.',
      ctaBannerSub:
        'பயிர்க்கடன், விதைகள், பாசன நீர் அல்லது மானியம் குறித்த கோரிக்கைகளை உழவர்கள் நேரடியாகப் பதிவு செய்யலாம்.',
      ctaBannerButton: 'அலுவலகத்தைத் தொடர்புகொள்ள',
      budgetSnapshotHeading: '2026–27 வேளாண் நிதிநிலை அறிக்கை — முக்கியத் துளிகள்',
      budgetSnapshotSub:
        'தமிழ்நாடு வேளாண்மை மற்றும் சார்புத்துறைகளுக்கான மொத்த நிதி ஒதுக்கீடு (திருத்தப்பட்ட மதிப்பீடு - RBE).',
      budgetExploreBtn: '20 துறை ஒதுக்கீடுகளைக் காண்க',
      prioritiesStripHeading: 'ஐந்து முக்கிய வேளாண் முன்னுரிமைகள்',
      supportHeading: 'உழவர்கள் அரசு உதவியைப் பெறுவது எப்படி',
      supportSub:
        'பயிர்க்கடன் தள்ளுபடி, தரமான விதை மானியம் மற்றும் வேளாண் சேவைகளைப் பெறுவதற்கான எளிய வழிமுறைகள்.',
      supportWelfareBtn: 'உழவர் நலத்திட்டங்களைக் காண்க',
      supportPortalLabel: 'tnagrisnet.tn.gov.in இணையதளம்',
      newsHeading: 'சமீபத்திய அறிவிப்புகள் & நிகழ்வுகள்',
      newsSub: 'அமைச்சர் அலுவலகம் மற்றும் வேளாண் துறையின் தேதியிட்ட முக்கியத் தகவல்கள்.',
      newsViewAllBtn: 'அனைத்துச் செய்திகளையும் காண்க',
      officesHeading: 'அலுவலகங்கள் & அதிகாரப்பூர்வ தொடர்புகள்',
      officesSub:
        'சென்னை தலைமைச் செயலகம், வேளாண்மைத் துறை இயக்குநரகம் மற்றும் கும்பகோணம் சட்டமன்ற உறுப்பினர் அலுவலகம்.',
    },
    about: {
      pageTitle: 'அறிமுகம்',
      heading: 'ஆர். வினோத்',
      bio: 'ஆர். வினோத் தஞ்சாவூர் மாவட்டம், கும்பகோணத்தைச் சேர்ந்தவர். 2026 தமிழ்நாடு சட்டமன்றத் தேர்தலில் தமிழக வெற்றிக் கழகம் சார்பில் போட்டியிட்டு, கும்பகோணம் தொகுதியில் 78,650 வாக்குகள் பெற்று வெற்றி பெற்றார். அந்தத் தேர்தலின் மிக நெருக்கமான போட்டிகளில் இதுவும் ஒன்று. தேர்தலுக்குப் பிறகு, முதலமைச்சர் விஜய் தலைமையிலான அமைச்சரவையில் வேளாண்மை மற்றும் உழவர் நலத்துறை அமைச்சராகப் பொறுப்பேற்றார்.',
      voteStatLabel: '2026 சட்டமன்றத் தேர்தல் வாக்குகள்',
      voteStatValue: '78,650',
      constituencyLabel: 'சொந்தத் தொகுதி',
      constituencyValue: 'கும்பகோணம், தஞ்சாவூர்',
      timelineHeading: 'பயணம் (காலவரிசை)',
      timeline: [
        {
          date: '2025',
          title: 'டெல்டா பகுதிகளில் மக்கள் தொடர்பு',
          detail: 'கும்பகோணம் மற்றும் அருகிலுள்ள டெல்டா பகுதிகளில் தவெக-வின் மக்கள் தொடர்புப் பணிகளில் பங்கேற்றார்.',
        },
        {
          date: 'ஏப்ரல் 2026',
          title: 'தொகுதி வேட்பாளர் அறிவிப்பு',
          detail: 'கும்பகோணம் தொகுதியில் தவெக வேட்பாளராக அறிவிக்கப்பட்டார்.',
        },
        {
          date: 'மே 2026',
          title: 'தேர்தல் வெற்றி மற்றும் அமைச்சரவைப் பொறுப்பு',
          detail: 'தேர்தலில் வெற்றி பெற்று வேளாண்மைத் துறை அமைச்சராகப் பொறுப்பேற்றார்.',
        },
        {
          date: 'ஜூன் 2026',
          title: 'சட்டமன்ற உறுப்பினர் அலுவலகத் திறப்பு',
          detail: 'கும்பகோணத்தில் தனது சட்டமன்ற உறுப்பினர் அலுவலகத்தைத் திறந்தார்.',
        },
        {
          date: 'ஆகஸ்ட் 2026',
          title: 'முதல் வேளாண் நிதிநிலை அறிக்கை',
          detail: '2026-27 வேளாண் நிதிநிலை அறிக்கையைத் தாக்கல் செய்தார்.',
        },
      ],
      optionalBioNote:
        '[விரும்பினால் சேர்க்க: கல்வி, இளமைக் காலம், அரசியலுக்கு முன் செய்த பணி, குடும்பப் பின்னணி, பொதுப்பணிக்கு வந்த காரணம்.]',
      visionHeading: 'நோக்கு வாசகம்',
      visionNote:
        '[நோக்கு வாசகம்: உழவர்கள், வேளாண்மை குறித்து அவரது சொந்த வார்த்தைகளில் ஒன்று அல்லது இரண்டு வரிகள். கற்பனையாக உருவாக்கிய மேற்கோள்களை வெளியிட வேண்டாம்.]',
      imageCaption: 'அமைச்சர் அலுவலகப் பணிச்சூழல் மாதிரிக் காட்சி — கும்பகோணம் & சென்னை.',
      imageAlt: 'வேளாண் கொள்கைக் கோப்புகள் மற்றும் நெற்கதிர்களுடன் கூடிய அலுவலக மேசை',
    },
    department: {
      pageTitle: 'துறை மற்றும் பொறுப்புகள்',
      heading: 'வேளாண்மை மற்றும் உழவர் நலத்துறை',
      overview:
        'பயிர் உற்பத்தி, விதை வழங்கல், மண் வளம், வேளாண் தொழில்நுட்பம், நலத்திட்டங்கள் ஆகியவற்றின் மூலம் தமிழ்நாடு முழுவதும் உள்ள உழவர்களுக்கு இத்துறை துணையாக உள்ளது.',
      areasHeading: 'அமைச்சரின் கீழ் உள்ள பிரிவுகள்',
      areasNote:
        '[அதிகாரப்பூர்வ துறை ஒதுக்கீட்டு அறிவிப்பைப் பார்த்து சரியான பட்டியலை உறுதிசெய்யவும். பொதுவாக வேளாண் விரிவாக்கம், விதைகள் மற்றும் இடுபொருட்கள், மண் மற்றும் நீர் பாதுகாப்பு, உழவர் உதவித் திட்டங்கள் அடங்கும்.]',
      institutionsHeading: 'தொடர்புடைய நிறுவனங்கள்',
      institutionName: 'தமிழ்நாடு வேளாண்மைப் பல்கலைக்கழகம் (TNAU), கோயம்புத்தூர்',
      institutionDesc:
        'கோயம்புத்தூரில் உள்ள தமிழ்நாடு வேளாண்மைப் பல்கலைக்கழகம் (TNAU), வேளாண் கல்வி மற்றும் ஆராய்ச்சிக்குப் பொறுப்பானது.',
      contactNote:
        'வேளாண்மைத் துறை இயக்குநரகம்: எண் 1, வாலாஜா சாலை, பொதுப்பணித்துறை வளாகம், சேப்பாக்கம், சென்னை – 600005 · தொலைபேசி: 044-28583323 · மின்னஞ்சல்: agrisec@tn.gov.in · இணையதளம்: tnagrisnet.tn.gov.in',
      imageCaption: 'மாநில வேளாண் ஆய்வுக்கான விதைகள், சிறுதானியங்கள், பயறுகள் மற்றும் மண் மாதிரிகள்.',
      imageAlt: 'வேளாண் ஆராய்ச்சி மையத்தில் காட்சிப்படுத்தப்பட்ட நெல் விதைகள், சிறுதானியங்கள் மற்றும் மண் மாதிரிகள்',
    },
    budget: {
      pageTitle: 'வேளாண்மை மற்றும் சார்புத்துறைகளுக்கான நிதி ஒதுக்கீடு – 2026–2027',
      pageSubtitle: 'தமிழ்நாடு அரசு · திருத்தப்பட்ட மதிப்பீடு (RBE) · மொத்த நிதி ஒதுக்கீடு: ₹58,374.09 கோடி',
      overviewHeading: 'மேலோட்டம்',
      overviewText:
        '2026 ஆகஸ்ட் 6 அன்று, பொது நிதிநிலை அறிக்கை தாக்கல் செய்யப்பட்ட மறுநாள், தவெக அரசின் முதல் தனி வேளாண் நிதிநிலை அறிக்கையை அமைச்சர் வினோத் சட்டமன்றத்தில் தாக்கல் செய்தார்.',
      overviewAlliedText:
        'விவசாயிகளின் வாழ்வாதாரத்தை மேம்படுத்துதல், வேளாண் உற்பத்தியை அதிகரித்தல், நவீன தொழில்நுட்பங்களைப் புகுத்துதல் மற்றும் வேளாண்மை சார்ந்த தொழில்களை வலுப்படுத்துதல் ஆகிய நோக்கங்களுடன் 2026–2027 ஆம் ஆண்டிற்கான வேளாண்மை மற்றும் சார்புத்துறைகளுக்கு மொத்தம் ₹58,374.09 கோடி நிதி ஒதுக்கீடு செய்யப்பட்டுள்ளது.',
      overviewSourceLabel:
        'ஆதாரம்: தமிழ்நாடு அரசின் வேளாண்மை நிதிநிலை அறிக்கை 2026–2027, இணைப்பு அட்டவணைகள் – பக்கங்கள் 94–95',
      overviewSourceNote: 'TNAU Agritech Portal · ஆகஸ்ட் 6, 2026 வெளியீடு',
      totalLabel: 'மொத்த நிதி ஒதுக்கீடு',
      totalAmount: '₹58,374.09 கோடி',
      capitalLabel: 'மூலதனச் செலவினம்',
      capitalAmount: '₹8,689.05 கோடி',
      revenueLabel: 'வருவாய்ச் செலவினம்',
      revenueAmount: '₹49,685.04 கோடி',
      publishingNote:
        'குறிப்பு: இவை வேளாண்மை மற்றும் சார்புத்துறைகளின் ஒருங்கிணைந்த ஒதுக்கீடுகள் (RBE 2026–2027). தனித்தனி துறைகளின் ஒதுக்கீடுகளாக இணையதளத்தில் வெளியிடும்போது இதே வகைப்பாட்டைப் பயன்படுத்தவும்.',
      highlightsHeading: 'முக்கியத் துறை ஒதுக்கீடுகள்',
      highlightAllocations: [
        { label: 'வேளாண்மைத்துறை', amount: '₹11,113.15 கோடி' },
        { label: 'தோட்டக்கலை மற்றும் மலைப்பயிர்கள்', amount: '₹1,777.36 கோடி' },
        { label: 'கால்வாய்களின் புனரமைப்பு', amount: '₹4,025.63 கோடி' },
        { label: 'நேரடி நெல் கொள்முதல் (TNCSC)', amount: '₹14,018.65 கோடி' },
        { label: 'ஊரக வளர்ச்சி மற்றும் ஊராட்சித்துறை', amount: '₹18,103.03 கோடி' },
      ],
      departmentTableHeading: 'துறைவாரியான நிதி ஒதுக்கீடு',
      departmentTableSub: 'தொகை ₹ கோடியில் (இரு தசம இடங்களுக்கு).',
      searchPlaceholder: 'துறையைத் தேடுங்கள்...',
      sortDefaultLabel: 'வரிசை (1–20)',
      sortAmountLabel: 'அதிக ஒதுக்கீடு முதலில்',
      colNo: 'வ.எண்',
      colDept: 'துறை',
      colAmount: 'நிதி ஒதுக்கீடு (₹ கோடி)',
      totalRowLabel: 'மொத்தம்',
      noMatchesLabel: 'பொருந்தும் துறைகள் எதுவுமில்லை.',
      departments: [
        { no: 1, department: 'வேளாண்மைத்துறை', amount: 11113.15, formattedAmount: '₹11,113.15 கோடி' },
        { no: 2, department: 'தோட்டக்கலை மற்றும் மலைப்பயிர்கள் துறை', amount: 1777.36, formattedAmount: '₹1,777.36 கோடி' },
        { no: 3, department: 'வேளாண்மை பொறியியல் துறை', amount: 623.33, formattedAmount: '₹623.33 கோடி' },
        { no: 4, department: 'வேளாண்மை விற்பனை மற்றும் வேளாண் வணிகத்துறை', amount: 322.69, formattedAmount: '₹322.69 கோடி' },
        { no: 5, department: 'தமிழ்நாடு வேளாண்மைப் பல்கலைக்கழகம்', amount: 781.79, formattedAmount: '₹781.79 கோடி' },
        { no: 6, department: 'விதைச்சான்று மற்றும் உயிர்மச் சான்றளிப்புத்துறை', amount: 78.41, formattedAmount: '₹78.41 கோடி' },
        { no: 7, department: 'சர்க்கரைத்துறை', amount: 261.74, formattedAmount: '₹261.74 கோடி' },
        { no: 8, department: 'கால்நடை பராமரிப்புத்துறை', amount: 1582.57, formattedAmount: '₹1,582.57 கோடி' },
        { no: 9, department: 'பால்வளத்துறை', amount: 850.31, formattedAmount: '₹850.31 கோடி' },
        { no: 10, department: 'மீன்வளம் மற்றும் மீனவர் நலத்துறை', amount: 1536.0, formattedAmount: '₹1,536.00 கோடி' },
        { no: 11, department: 'தமிழ்நாடு கால்நடை மருத்துவ அறிவியல் பல்கலைக்கழகம்', amount: 397.74, formattedAmount: '₹397.74 கோடி' },
        { no: 12, department: 'தமிழ்நாடு மீன்வளப் பல்கலைக்கழகம்', amount: 50.86, formattedAmount: '₹50.86 கோடி' },
        { no: 13, department: 'கூட்டுறவுத்துறை (பயிர்க்கடன்)', amount: 701.49, formattedAmount: '₹701.49 கோடி' },
        { no: 14, department: 'தமிழ்நாடு நுகர்பொருள் வாணிபக் கழகம் (நேரடி நெல் கொள்முதல்)', amount: 14018.65, formattedAmount: '₹14,018.65 கோடி' },
        { no: 15, department: 'ஊரக வளர்ச்சி மற்றும் ஊராட்சித்துறை', amount: 18103.03, formattedAmount: '₹18,103.03 கோடி' },
        { no: 16, department: 'உணவு பதப்படுத்துதல்', amount: 183.79, formattedAmount: '₹183.79 கோடி' },
        { no: 17, department: 'பட்டுவளர்ச்சித்துறை', amount: 102.99, formattedAmount: '₹102.99 கோடி' },
        { no: 18, department: 'வனத்துறை', amount: 1531.38, formattedAmount: '₹1,531.38 கோடி' },
        { no: 19, department: 'வருவாய்த்துறை (பயிர் சேதம் மற்றும் உழவர் பாதுகாப்புத் திட்டம்)', amount: 331.17, formattedAmount: '₹331.17 கோடி' },
        { no: 20, department: 'கால்வாய்களின் புனரமைப்பு', amount: 4025.63, formattedAmount: '₹4,025.63 கோடி' },
      ],
      capRevHeading: 'மூலதனம் மற்றும் வருவாய் செலவின ஒதுக்கீடு',
      capRevParticularsCol: 'செலவின வகை',
      capRevAllocationCol: 'நிதி ஒதுக்கீடு',
      capRevRows: [
        { label: 'மூலதனச் செலவினம்', amount: '₹8,689.05 கோடி' },
        { label: 'வருவாய்ச் செலவினம்', amount: '₹49,685.04 கோடி' },
        { label: 'மொத்தம்', amount: '₹58,374.09 கோடி', isTotal: true },
      ],
      objectivesHeading: 'அரசின் முக்கிய நோக்கம்',
      objectives: [
        'விவசாயிகளின் வருமானத்தை உயர்த்துதல்.',
        'வேளாண் உற்பத்தி மற்றும் உற்பத்தித் திறனை அதிகரித்தல்.',
        'நவீன வேளாண் இயந்திரங்கள் மற்றும் ட்ரோன் தொழில்நுட்பத்தை ஊக்குவித்தல்.',
        'நீர்வள மேலாண்மை மற்றும் பாசன வசதிகளை மேம்படுத்துதல்.',
        'விவசாயிகளுக்கு தரமான விதைகள் மற்றும் இடுபொருட்கள் கிடைப்பதை உறுதி செய்தல்.',
        'விவசாயிகள் உற்பத்தியாளர் அமைப்புகளை (FPOs) வலுப்படுத்துதல்.',
        'வேளாண் மதிப்புக் கூட்டுதல் மற்றும் சந்தை வாய்ப்புகளை விரிவுபடுத்துதல்.',
        'இயற்கை வேளாண்மை மற்றும் நிலையான விவசாய முறைகளை ஊக்குவித்தல்.',
        'கால்நடை, பால்வளம் மற்றும் மீன்வளத்துறைகளை மேம்படுத்துதல்.',
      ],
      motto: 'விவசாயிகளின் நலன் – வேளாண்மையின் வளர்ச்சி – வளமான தமிழ்நாடு!',
      prioritiesHeading: 'முன்னுரிமைப் பகுதிகள்',
      priorities: [
        {
          title: 'மண் பாதுகாப்பு மற்றும் மண் வளம்',
          description: 'மண்ணின் வளத்தைப் பாதுகாக்கவும் மீட்கவும் இயக்கங்கள்.',
          icon: 'soil',
        },
        {
          title: 'செயற்கை நுண்ணறிவு (AI) சார்ந்த உழவர் சேவைகள்',
          description: 'உழவர்களுக்கான செயலி மற்றும் ஆலோசனைச் சேவைகள்.',
          icon: 'ai',
        },
        {
          title: 'சிறுதானியங்கள்',
          description: 'சிறுதானிய சாகுபடியை ஊக்குவித்தல்.',
          icon: 'millet',
        },
        {
          title: 'பயறு மற்றும் எண்ணெய் வித்துகள்',
          description: 'தன்னிறைவை நோக்கிய முயற்சி.',
          icon: 'pulses',
        },
        {
          title: 'தரமான விதைகள்',
          description: 'தரமான நெல் விதைக்கான மானியம்.',
          icon: 'seed',
        },
      ],
      figuresHeading: 'முக்கிய புள்ளிவிவரங்கள்',
      figuresReport: 'ரூ. 600 கோடி மதிப்பிலான இயக்கம் குறித்து செய்திகள் குறிப்பிடுகின்றன.',
      figuresNote:
        '[அது எதை உள்ளடக்கியது என்பதையும் மற்ற ஒதுக்கீடுகளையும் அதிகாரப்பூர்வ நிதிநிலை உரையிலிருந்து உறுதிசெய்த பிறகே எந்த எண்ணையும் வெளியிடவும்.]',
      figuresSourceLabel: 'ஆதாரம் (நிதிநிலை உரை 2026-27)',
      downloadsHeading: 'அதிகாரப்பூர்வ ஆதாரம் & பதிவிறக்கங்கள்',
      downloadsNote:
        '2026–2027 தமிழ்நாடு சட்டமன்ற வேளாண்மை நிதிநிலை அறிக்கை தமிழ் PDF (இணைப்பு அட்டவணைகள் – பக்கங்கள் 94–95 உள்ளடக்கியது).',
      officialPdfUrl: OFFICIAL_BUDGET_PDF_URL,
      downloadButtonLabel: 'அதிகாரப்பூர்வ தமிழ் நிதிநிலை அறிக்கை PDF-ஐத் திறக்கவும் (06.08.2026)',
      officialSourceTitle: 'அதிகாரப்பூர்வ ஆதாரம்',
      officialSourceDetail:
        'தமிழ்நாடு அரசின் வேளாண்மை நிதிநிலை அறிக்கை 2026–2027 – தமிழ் PDF (இணைப்பு அட்டவணைகள் – பக்கங்கள் 94–95) · TNAU Agritech Portal',
      imageCaption:
        'தலைமைச் செயலகம், 6.8.2026: தமிழ்நாடு அரசின் 2026–2027 வேளாண்மை நிதிநிலை அறிக்கையைச் சட்டமன்றத்தில் தாக்கல் செய்வதற்கு முன்பாக முதலமைச்சர் ச. ஜோசப் விஜய் அவர்களை அமைச்சர் ர. வினோத் சந்தித்து வாழ்த்துப் பெற்றார்.',
      imageAlt:
        '2026 ஆகஸ்ட் 6 அன்று தலைமைச் செயலகத்தில் முதலமைச்சர் ச. ஜோசப் விஜய் மற்றும் வேளாண்மை அமைச்சர் ர. வினோத் ஆகியோர் 2026–2027 வேளாண்மை நிதிநிலை அறிக்கை கோப்பைக் கையில் ஏந்தியுள்ள காட்சி',
    },
    welfare: {
      pageTitle: 'உழவர் நலன்',
      loanHeading: 'பயிர்க்கடன் தள்ளுபடி',
      loanText:
        '2026 மே 25 அன்று, கூட்டுறவு வங்கிகளில் கடன் பெற்ற சிறு, குறு விவசாயிகளின் ரூ. 50,000 வரையிலான பயிர்க்கடன்களைத் தள்ளுபடி செய்வதாக முதலமைச்சர் விஜய் அறிவித்தார். முழுமையான தள்ளுபடி குறித்த மேலும் ஓர் அறிவிப்பு விரைவில் வரும் என்று அமைச்சர் கூறியுள்ளார்.',
      loanNote: '[இறுதியானவுடன் புதுப்பிக்கவும்.]',
      loanSourceLabel: 'ஆதாரம் (மே 25, 2026 அறிவிப்பு)',
      whitePaperHeading: 'வேளாண் துறை வெள்ளை அறிக்கை',
      whitePaperText:
        'வேளாண் துறை குறித்த வெள்ளை அறிக்கையை அரசு விரைவில் வெளியிடும் என்று அமைச்சர் கூறியுள்ளார்.',
      whitePaperNote: '[வெளியானதும் இணைப்பைச் சேர்க்கவும்.]',
      whitePaperSourceLabel: 'ஆதாரம் (ஜூன் 26, 2026 அறிக்கை)',
      helpHeading: 'உழவர்கள் உதவி பெறுவது எப்படி (மாதிரி)',
      helpSteps: [
        'உங்கள் பகுதியிலுள்ள வேளாண் விரிவாக்க மையத்திற்குச் செல்லுங்கள்.',
        'நில ஆவணங்களையும் ஆதார் அட்டையையும் எடுத்துச் செல்லுங்கள். [திட்டத்திற்கேற்ப உறுதிசெய்யவும்.]',
        'உங்கள் வட்டார வேளாண் அலுவலரைத் தொடர்புகொள்ளுங்கள்.',
        'தொடர்புப் பக்கம் வழியாக அமைச்சரின் அலுவலகத்திற்கு எழுதுங்கள்.',
      ],
      faqHeading: 'அடிக்கடி கேட்கப்படும் கேள்விகள்',
      faqNote:
        '[அடிக்கடி கேட்கப்படும் கேள்விகள்: அதிகாரப்பூர்வ திட்ட வழிகாட்டுதல்களிலிருந்து தகுதி, ஆவணங்கள், கடைசி தேதிகள் குறித்த 5 அல்லது 6 கேள்விகளைச் சேர்க்கவும்.]',
      imageCaption: 'காவிரி டெல்டா வயல்களில் சாகுபடிப் பணியில் ஈடுபட்டுள்ள உழவர்கள்.',
      imageAlt: 'பசுமையான நெல் வயல்களில் பணியாற்றும் தமிழ்நாடு உழவர்கள்',
    },
    kumbakonam: {
      pageTitle: 'கும்பகோணம் (தொகுதி)',
      aboutHeading: 'தொகுதி பற்றி',
      aboutParagraphs: [
        'கும்பகோணம் சட்டமன்றத் தொகுதி (எண் 171) காவிரி டெல்டாவின் மையப்பகுதியான தஞ்சாவூர் மாவட்டத்தில் அமைந்துள்ளது. தென்னிந்தியாவின் “கோயில் நகரம்” எனப் போற்றப்படும் இது, தமிழ்நாட்டின் பண்பாட்டு முக்கியத்துவம் வாய்ந்த தொகுதிகளில் ஒன்றாகும்.',
        'வரலாற்றுச் சிறப்புமிக்க கும்பகோணம் நகரத்தையும் சுற்றியுள்ள வேளாண் கிராமங்களையும் இத்தொகுதி உள்ளடக்கியது. ஆதி கும்பேஸ்வரர், சாரங்கபாணி, நாகேஸ்வரர், ஒப்பிலியப்பன் உள்ளிட்ட பழமையான கோயில்கள், 12 ஆண்டுகளுக்கு ஒருமுறை நடைபெறும் மகாமகம் திருவிழா, பட்டு நெசவு, பித்தளைப் பாத்திரத் தொழில் மற்றும் காவிரிக் கால்வாய்களால் பாசனம் பெறும் செழிப்பான நெல் வயல்களுக்கு இத்தொகுதி புகழ்பெற்றது.',
      ],
      keyFactsHeading: 'முக்கியத் தகவல்கள்',
      keyFacts: [
        { label: 'மாவட்டம்', value: 'தஞ்சாவூர்' },
        { label: 'மக்களவைத் தொகுதி', value: 'மயிலாடுதுறை' },
        { label: 'மொத்த வாக்காளர்கள் (2026)', value: '2,54,383' },
        { label: 'தொகுதி வகை', value: 'பொது' },
        { label: 'தற்போதைய சட்டமன்ற உறுப்பினர்', value: 'ஆர். வினோத் (தமிழக வெற்றிக் கழகம்)' },
      ],
      officeHeading: 'சட்டமன்ற உறுப்பினர் அலுவலகம்',
      officeIntro: 'சட்டமன்ற உறுப்பினர் அலுவலகம் (ஜூன் 26, 2026 அன்று திறக்கப்பட்டது) கீழ்க்காணும் முகவரியில் செயல்படுகிறது:',
      officeAddress: 'எண் 6/6A, வராககுளம் தெரு, கும்பகோணம், தஞ்சாவூர் மாவட்டம் – 612001',
      officePhoneLabel: 'தொலைபேசி',
      officePhone: '+91 63820 10408',
      officeEmailLabel: 'மின்னஞ்சல்',
      officeEmail: 'mlakumbakonam@tn.gov.in',
      officeMeetingNote:
        'பொதுமக்கள் சந்திப்பு நேரம் வழக்கமாக நடைபெற்று வருகிறது. அண்மை நேர விவரங்களை அலுவலகம் அல்லது கீழே உள்ள கோரிக்கைப் படிவம் வழியாகத் தெரிந்துகொள்ளலாம்.',
      localWorkHeading: 'உள்ளூர் பணிகள்',
      localWorkIntro:
        '2026-இல் பொறுப்பேற்றது முதல் தொகுதியில் கீழ்க்காணும் பணிகளும் முயற்சிகளும் மேற்கொள்ளப்பட்டு வருகின்றன:',
      localWorks: [
        {
          title: 'பாசனம் & கால்வாய்கள்',
          description:
            'பல தசாப்தங்களுக்குப் பிறகு கால்வாய் தூர்வாரும் பணிகள் (தேப்பெருமாநல்லூர் / மோரி கால்வாய் உட்பட) மீண்டும் தொடங்கப்பட்டுள்ளன. காவிரிப் பாசனக் கால்வாய்களில் தொடர்ந்து ஆய்வுகள் மேற்கொள்ளப்படுகின்றன.',
          icon: 'canal',
        },
        {
          title: 'வேளாண் ஆதரவு',
          description:
            'மானியத் திட்டங்களின் கீழ் வேளாண் இயந்திரங்கள் வழங்குதல், பழையாறு கிராமத்தில் மண் வள இயக்கம் தொடக்கம் மற்றும் டெல்டா உழவர்களுக்கான பயிர்ச்சேத மதிப்பீட்டுப் பணிகளை எளிதாக்குதல்.',
          icon: 'agri',
        },
        {
          title: 'சாலைகள் & குடிநீர் வசதிகள்',
          description:
            'கொரநாட்டுக் கருப்பூர் – நத்தம் போன்ற கிராமங்களில் நீண்ட காலமாக நிலுவையிலிருந்த சாலைப் பணிகள் மற்றும் குடிநீர் வசதிகள் குறித்து நேரில் ஆய்வு செய்யப்பட்டு, மதிப்பீடுகள் தயாரித்து விரைந்து செயல்படுத்த உத்தரவுகள் பிறப்பிக்கப்பட்டுள்ளன.',
          icon: 'road',
        },
        {
          title: 'பொதுப் போக்குவரத்து',
          description:
            'மாணவர்கள், பெண்கள் மற்றும் பொதுமக்களின் பயண வசதியை மேம்படுத்த கும்பகோணம் பேருந்து நிலையத்திலிருந்து பல புதிய பேருந்து சேவைகள் தொடங்கி வைக்கப்பட்டன.',
          icon: 'bus',
        },
        {
          title: 'கோயில்கள் & மகாமகம் முன்னேற்பாடுகள்',
          description:
            'நாகேஸ்வரன் கோயில் அருகே யாத்ரி நிவாஸ் கட்டுமானம் மற்றும் சாரங்கபாணி கோயில் திருப்பணிகள் உள்ளிட்ட மகாமகம் திருவிழா சார்ந்த பணிகள் ஆய்வு செய்யப்பட்டு விரைவுபடுத்தப்படுகின்றன.',
          icon: 'temple',
        },
        {
          title: 'நகராட்சி அடிப்படை வசதிகள்',
          description:
            'பூட்டப்பட்டிருந்த நகராட்சி மண்டல அலுவலகங்களைத் திறக்க அறிவுறுத்தல் மற்றும் நகர் முழுவதும் வடிகால், பருவமழை முன்னேற்பாடு பணிகள் ஆய்வு.',
          icon: 'civic',
        },
      ],
      localWorkFooterNote:
        'மேற்கண்ட பிரிவுகள் தொடர்பான கோரிக்கைகளைப் பொதுமக்கள் கீழே உள்ள படிவத்தின் மூலம் சமர்ப்பிக்கலாம்.',
      formHeading: 'மக்கள் கோரிக்கைப் படிவம்',
      formFields: {
        name: 'பெயர்',
        namePlaceholder: 'உங்கள் முழுப் பெயரை உள்ளிடவும்',
        phone: 'தொலைபேசி எண்',
        phonePlaceholder: '10 இலக்க அலைபேசி எண்',
        ward: 'கிராமம் அல்லது வார்டு',
        wardPlaceholder: 'கிராமம், ஊராட்சி அல்லது நகராட்சி வார்டு',
        category: 'பிரச்சனை வகை',
        categories: [
          'பாசனம் மற்றும் கால்வாய்கள்',
          'வேளாண்மை மற்றும் விதைகள்',
          'சாலை மற்றும் அடிப்படை வசதிகள்',
          'குடிநீர்',
          'பொதுக் குறை / மற்றவை',
        ],
        categoryHints: [
          'கவனம் செலுத்த வேண்டிய கால்வாய், மதகு, வடிகால் அல்லது கிராம நீர்நிலையைக் குறிப்பிடவும்.',
          'தேவையான பயிர் வகை, கூட்டுறவு/வேளாண் விரிவாக்க மையம் அல்லது இடுபொருள் தேவையைக் குறிப்பிடவும்.',
          'தெருவின் பெயர், நகராட்சி வார்டு/ஊராட்சி மற்றும் அருகிலுள்ள அடையாளத்தைக் குறிப்பிடவும்.',
          'வார்டு, தெரு அல்லது குடிநீர்க் குழாய்/தொட்டிப் பிரச்சனை எத்தனை நாட்களாக உள்ளது என்பதைக் குறிப்பிடவும்.',
          'தெளிவான விவரங்கள், தேதிகள் அல்லது முந்தைய மனு எண் இருந்தால் பகிரவும்.',
        ],
        details: 'விவரங்கள்',
        detailsPlaceholder: 'உங்கள் தொகுதி கோரிக்கையைத் தெளிவாகக் குறிப்பிடவும்',
        requiredNote: '* குறியிடப்பட்ட அனைத்துப் புலங்களும் கட்டாயமானவை.',
        phoneHint: '10 இலக்கங்கள் · தொகுதி தொடர்புக்கு மட்டுமே பயன்படுத்தப்படும்',
        charactersLabel: 'எழுத்துகள்',
        submit: 'கோரிக்கையை அனுப்பவும்',
        clearForm: 'அழி',
        privacyNote: 'உங்கள் விவரங்கள் உங்கள் கோரிக்கைக்குப் பதிலளிக்க மட்டுமே பயன்படுத்தப்படும்.',
        successTitle: 'மக்கள் கோரிக்கை பதிவு செய்யப்பட்டது',
        successBody:
          'நன்றி. கும்பகோணம் தொகுதிக்கான உங்கள் கோரிக்கை சட்டமன்ற உறுப்பினர் அலுவலகப் பார்வைக்காகப் பதிவு செய்யப்பட்டுள்ளது. கீழே உள்ள குறிப்பு எண்ணைச் சேமிக்கவும் அல்லது மின்னஞ்சல் வழியாகவும் அனுப்பலாம்.',
        submittedSummaryHeading: 'பதிவு செய்யப்பட்ட கோரிக்கை விவரங்கள்',
        copyRef: 'குறிப்பு எண்ணை நகலெடு',
        copiedRef: 'நகலெடுக்கப்பட்டது',
        sendViaEmail: 'மின்னஞ்சலில் அனுப்புக',
        sendAnother: 'மற்றொரு கோரிக்கையை அனுப்பவும்',
        errors: {
          nameRequired: 'தயவுசெய்து உங்கள் பெயரை உள்ளிடவும்.',
          phoneInvalid: 'சரியான 10 இலக்க அலைபேசி எண்ணை உள்ளிடவும்.',
          wardRequired: 'தயவுசெய்து உங்கள் கிராமம் அல்லது வார்டை உள்ளிடவும்.',
          detailsRequired: 'தயவுசெய்து கோரிக்கை விவரங்களை உள்ளிடவும்.',
          detailsTooShort: 'அலுவலகம் உதவ குறைந்தது 15 எழுத்துகளிலாவது விவரங்களை எழுதவும்.',
        },
      },
      imageCaption: 'டெல்டா நெல் வயல்களுக்கு நடுவே காட்சியளிக்கும் கும்பகோணம் கோபுரங்கள்.',
      imageAlt: 'பசுமை வயல்களும் கோயில் கோபுரங்களும் சூழ்ந்த கும்பகோணம் காட்சி',
    },
    news: {
      pageTitle: 'செய்திகள் மற்றும் புதுப்பிப்புகள்',
      leadText:
        'அமைச்சரின் அலுவலகம் மற்றும் வேளாண் துறையிலிருந்து சரிபார்க்கப்பட்ட முக்கிய அறிவிப்புகளும் நிகழ்வுகளும்.',
      formatNote:
        '[ஒவ்வொரு செய்திக்கான வடிவம்: தேதி | தலைப்பு | 2 வரிச் சுருக்கம் | மூல இணைப்பு. ஒவ்வொன்றுக்கும் அதிகாரப்பூர்வ செய்திக்குறிப்பு அல்லது நம்பகமான செய்தி அறிக்கையை இணைக்கவும்.]',
      items: [
        {
          id: 'budget-2026',
          date: 'ஆகஸ்ட் 6, 2026',
          headline: 'தவெக அரசின் முதல் வேளாண் நிதிநிலை அறிக்கை தாக்கல்',
          summary:
            '2026-27 ஆம் ஆண்டிற்கான தனி வேளாண் நிதிநிலை அறிக்கையை அமைச்சர் ஆர். வினோத் சட்டமன்றத்தில் தாக்கல் செய்தார். மண் வளம், AI உழவர் சேவைகள், சிறுதானியங்கள், பயறுகள் மற்றும் நெல் விதை மானியம் ஆகியவை இதில் இடம்பெற்றன.',
          sourceLabel: 'அதிகாரப்பூர்வ தமிழ் நிதிநிலை அறிக்கை PDF (TNAU Agritech Portal)',
          sourceUrl: OFFICIAL_BUDGET_PDF_URL,
          sourceNote:
            'TNAU Agritech Portal இணையதளத்தில் வெளியிடப்பட்டுள்ள 2026–2027 தமிழ்நாடு சட்டமன்ற வேளாண்மை நிதிநிலை அறிக்கை தமிழ் PDF (06.08.2026).',
        },
        {
          id: 'mla-office-whitepaper',
          date: 'ஜூன் 26, 2026',
          headline:
            'அமைச்சர் தனது கும்பகோணம் சட்டமன்ற உறுப்பினர் அலுவலகத்தைத் திறந்து, வேளாண் துறை வெள்ளை அறிக்கை குறித்து அறிவித்தார்',
          summary:
            'பொதுமக்கள் மற்றும் உழவர்களின் குறைகளைக் கேட்க கும்பகோணத்தில் தனது அலுவலகத்தைத் திறந்த அமைச்சர், வேளாண் துறை குறித்த வெள்ளை அறிக்கை வெளியிடப்படும் எனத் தெரிவித்தார்.',
          sourceLabel: 'அதிகாரப்பூர்வ செய்திக்குறிப்பு / செய்தி அறிக்கை',
          sourceNote:
            '[வெளியிடுவதற்கு முன் ஜூன் 26, 2026 கும்பகோணம் அலுவலகத் திறப்பு விழா செய்தி இணைப்பைச் சேர்க்கவும்.]',
        },
        {
          id: 'crop-loan-waiver',
          date: 'மே 25, 2026',
          headline: 'சிறு, குறு விவசாயிகளுக்குப் பயிர்க்கடன் தள்ளுபடி அறிவிப்பு',
          summary:
            'கூட்டுறவு வங்கிகளில் சிறு, குறு விவசாயிகள் பெற்ற ரூ. 50,000 வரையிலான பயிர்க்கடன்களைத் தள்ளுபடி செய்வதாக முதலமைச்சர் விஜய் அறிவித்தார்; முழுமையான தள்ளுபடி குறித்து மேலும் அறிவிப்பு வரும் என அமைச்சர் தெரிவித்தார்.',
          sourceLabel: 'அதிகாரப்பூர்வ செய்திக்குறிப்பு / செய்தி அறிக்கை',
          sourceNote:
            '[வெளியிடுவதற்கு முன் மே 25, 2026 அரசாணை அல்லது அதிகாரப்பூர்வ செய்தி அறிக்கை இணைப்பைச் சேர்க்கவும்.]',
        },
      ],
      sourceModalTitle: 'செய்தி ஆதாரக் குறிப்பு',
      sourceModalClose: 'மூடுக',
    },
    contact: {
      pageTitle: 'தொடர்புக்கு',
      formHeading: 'அமைச்சருக்கு எழுதுங்கள்',
      formNote: '“உங்கள் விவரங்கள் உங்கள் கோரிக்கைக்குப் பதிலளிக்க மட்டுமே பயன்படுத்தப்படும்.”',
      fields: {
        name: 'பெயர்',
        namePlaceholder: 'உங்கள் முழுப் பெயர்',
        phone: 'தொலைபேசி',
        phonePlaceholder: '10 இலக்க அலைபேசி எண்',
        location: 'மாவட்டம் / கிராமம்',
        locationPlaceholder: 'எ.கா., தஞ்சாவூர் / பாபநாசம்',
        topic: 'தலைப்பு',
        topics: ['கடன்', 'விதை', 'நீர்', 'மானியம்', 'மற்றவை'],
        topicHints: [
          'கூட்டுறவு வங்கி/சங்கத்தின் பெயர் அல்லது கடன் விவரங்களைக் குறிப்பிடவும்.',
          'பயிர் வகை, வட்டார வேளாண் விரிவாக்க மையம் அல்லது விதைத் தேவையைக் குறிப்பிடவும்.',
          'பாசனக் கால்வாய், குளம், மதகு அல்லது பாதிக்கப்பட்ட பகுதியின் பெயரைக் குறிப்பிடவும்.',
          'நீங்கள் கேட்கும் திட்டத்தின் பெயர் அல்லது வேளாண் இடுபொருள் மானியத்தைக் குறிப்பிடவும்.',
          'தொடர்புடைய தேதிகள், அலுவலகக் குறிப்பு அல்லது வட்டார விவரங்களைப் பகிரவும்.',
        ],
        message: 'செய்தி',
        messagePlaceholder: 'உங்கள் வேளாண் பிரச்சனை அல்லது கோரிக்கையைப் பகிரவும்',
        requiredNote: '* குறியிடப்பட்ட அனைத்துப் புலங்களும் கட்டாயமானவை.',
        phoneHint: '10 இலக்கங்கள் · தொடர்புகொள்ள மட்டுமே பயன்படுத்தப்படும்',
        charactersLabel: 'எழுத்துகள்',
        submit: 'செய்தியை அனுப்புக',
        clearForm: 'அழி',
        successTitle: 'உங்கள் செய்தி பதிவு செய்யப்பட்டது',
        successBody:
          'வேளாண்மை மற்றும் உழவர் நலத்துறை அமைச்சரின் அலுவலகத்திற்கு எழுதியதற்கு நன்றி. கீழே உள்ள குறிப்பு எண்ணைச் சேமிக்கவும் அல்லது மின்னஞ்சல் வழியாகவும் அனுப்பலாம்.',
        submittedSummaryHeading: 'பதிவு செய்யப்பட்ட விவரங்கள்',
        copyRef: 'குறிப்பு எண்ணை நகலெடு',
        copiedRef: 'நகலெடுக்கப்பட்டது',
        sendViaEmail: 'மின்னஞ்சலில் அனுப்புக',
        sendAnother: 'மற்றொரு செய்தியை எழுதவும்',
        errors: {
          nameRequired: 'தயவுசெய்து உங்கள் பெயரை உள்ளிடவும்.',
          phoneInvalid: 'சரியான 10 இலக்க அலைபேசி எண்ணை உள்ளிடவும்.',
          locationRequired: 'தயவுசெய்து உங்கள் மாவட்டம் அல்லது கிராமத்தை உள்ளிடவும்.',
          messageRequired: 'தயவுசெய்து உங்கள் செய்தியை உள்ளிடவும்.',
          messageTooShort: 'அலுவலகம் உதவ குறைந்தது 15 எழுத்துகளிலாவது விவரங்களை எழுதவும்.',
        },
      },
      officesHeading: 'அலுவலகங்கள் & தொடர்புகள்',
      offices: [
        {
          title: 'சென்னை (தலைமைச் செயலகம் & வேளாண்மைத் துறை தலைமையகம்)',
          icon: 'map',
          entries: [
            {
              label: 'தலைமைச் செயலக அலுவலகம்',
              text: 'மாண்புமிகு வேளாண்மை மற்றும் உழவர் நலத்துறை அமைச்சர் அலுவலகம், தலைமைச் செயலகம், புனித ஜார்ஜ் கோட்டை, சென்னை – 600009',
              phone: '044-25670979',
              phoneHref: 'tel:04425670979',
            },
            {
              label: 'வேளாண்மைத் துறை இயக்குநரகம்',
              text: 'எண் 1, வாலாஜா சாலை, பொதுப்பணித்துறை வளாகம், சேப்பாக்கம், சென்னை – 600005',
              phone: '044-28583323',
              phoneHref: 'tel:04428583323',
            },
          ],
        },
        {
          title: 'கும்பகோணம் சட்டமன்ற உறுப்பினர் அலுவலகம்',
          icon: 'map',
          entries: [
            {
              label: 'முகவரி',
              text: 'எண் 6/6A, வராககுளம் தெரு, கும்பகோணம், தஞ்சாவூர் மாவட்டம் – 612001',
            },
            {
              label: 'தொலைபேசி',
              text: '+91 63820 10408',
              href: 'tel:+916382010408',
            },
          ],
        },
        {
          title: 'அதிகாரப்பூர்வ டிஜிட்டல் தொடர்புகள்',
          icon: 'mail',
          entries: [
            {
              label: 'சட்டமன்ற உறுப்பினர் மின்னஞ்சல்',
              text: 'mlakumbakonam@tn.gov.in',
              href: 'mailto:mlakumbakonam@tn.gov.in',
            },
            {
              label: 'வேளாண்மைத் துறை செயலாளர் மின்னஞ்சல்',
              text: 'agrisec@tn.gov.in',
              href: 'mailto:agrisec@tn.gov.in',
            },
            {
              label: 'X (Twitter)',
              text: '@vinothravi11',
              href: 'https://x.com/vinothravi11',
            },
            {
              label: 'Instagram',
              text: '@vinoth_ravii',
              href: 'https://instagram.com/vinoth_ravii',
            },
            {
              label: 'Facebook',
              text: 'Vinoth Ravi',
            },
            {
              label: 'அரசு இணையதளம்',
              text: 'tnagrisnet.tn.gov.in',
              href: 'https://tnagrisnet.tn.gov.in',
            },
          ],
        },
      ],
    },
    footer: {
      statement:
        'ஆர். வினோத், வேளாண்மை மற்றும் உழவர் நலத்துறை அமைச்சர், தமிழ்நாடு அரசு அவர்களின் அதிகாரப்பூர்வ அறிமுகப் பக்கம்.',
      verificationNote:
        '[இந்த இணையதளம் அவரது அலுவலகத்தால் நடத்தப்படுகிறதா இல்லையா என்பதைத் தெளிவாகக் குறிப்பிடவும்.]',
      pagesHeading: 'பக்கங்கள்',
      quickConnectHeading: 'அலுவலகங்கள் & மொழி',
      languageLabel: 'மொழி',
    },
  },
};

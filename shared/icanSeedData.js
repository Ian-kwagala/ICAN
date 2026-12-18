export const CATALOG_VERSION = '2026.12.18.1';

export const ICAN_DEFAULT_CATALOG = {
  organization: {
    name: "Imani Children's Abilities Network",
    shortName: 'ICAN',
    tagline: "Promoting Every Child's Potential",
    registrationNote: 'Community-Based Nonprofit Organization (CBO) • Uganda',
    introSummary:
      "Imani Children's Abilities Network (ICAN) is a community-based organization (CBO) dedicated to restoring hope, dignity, and opportunity to vulnerable and special-needs children in Uganda. Through education, community outreach, and rehabilitation, ICAN nurtures children to reach their full potential in a safe, loving, and empowering environment regardless of their ability, background, or circumstance.",
    welcomeStatement:
      "Imani Children's Abilities Network (ICAN) is a child-centered, nonprofit organization dedicated to promoting every child's potential through education, protection, residential care, and empowerment. We serve vulnerable children, including those with special needs, through two inclusive schools and a fully supported children's home.",
    philosophyQuote:
      'At ICAN, we believe that every child is gifted with unique abilities and, with the right environment, love, and support, can grow into confident, responsible, and productive members of society.',
    vision:
      'A world where every child lives with dignity, opportunity, and the freedom to realize their full potential.',
    mission:
      "To promote every child's potential through quality education, holistic care, protection, and empowerment within supportive family and community environments.",
    whoWeAre:
      "Imani Children's Abilities Network (ICAN) is a nonprofit, community-based organization established to nurture, protect, and empower vulnerable and special-needs children in Uganda. We operate at the intersection of education, child protection, and family strengthening, ensuring that every child under our care receives both immediate support and long-term development opportunities.",
    beliefs: [
      'Every child matters',
      'Every child is capable',
      'Every child deserves an opportunity',
    ],
    whyIcan: [
      {
        title: 'Child-Centered Approach',
        detail:
          'Every learning plan, therapy referral, and mentorship path is tailored around the dignity, voice, and unique strengths of the individual child.',
      },
      {
        title: 'Inclusive Education',
        detail:
          'Children with and without disabilities learn side by side in barrier-free classrooms equipped with assistive tools, Sign Language, and individualized instruction.',
      },
      {
        title: 'Strong Child Safeguarding Systems',
        detail:
          'Strict child-protection protocols, trained safeguarding focal staff, background-vetted caregivers, and confidential reporting protect every learner.',
      },
    ],
    homepagePillars: [
      'Provide inclusive education at all our institutions',
      'Offer safe support and home visits',
      'Support children with special needs and their families',
      'Strengthen families and communities',
      'Restore hope to vulnerable children',
      'Support families impacted by HIV/AIDS and COVID-19',
    ],
    integratedServices: [
      {
        title: 'Inclusive Education at All Our Institutions',
        description:
          'Full nursery and primary schooling across our Ntinda and Wakiso campuses with wheelchair-accessible facilities, adaptive learning materials, and Individualized Education Plans (IEPs).',
      },
      {
        title: 'Special Needs Support & Rehabilitation Referrals',
        description:
          'Functional assessments, physiotherapy, occupational and speech therapy coordination, mobility aids, and specialist medical referrals with partner hospitals.',
      },
      {
        title: 'Psychosocial Support',
        description:
          'Trauma-informed counseling, peer support circles, and emotional wellbeing sessions led by resident child counselors and social workers.',
      },
      {
        title: 'Child Safeguarding & Protection Services',
        description:
          'Emergency protection coordination with District Probation and Social Welfare Officers (PSWOs), safe residential care at our Mukono home, and family tracing.',
      },
      {
        title: 'Community Outreach & Family Strengthening',
        description:
          'Regular home visits, caregiver training on disability inclusion, household livelihood guidance, and targeted support for families impacted by HIV/AIDS and COVID-19.',
      },
      {
        title: 'Life-Skills Training & Mentorship',
        description:
          'Practical daily-living skills, creative arts, vocational crafts, reproductive health awareness, and youth leadership mentorship.',
      },
    ],
    impactStats: [
      { value: '485+', label: 'Learners Enrolled Across Two Inclusive Schools' },
      { value: '64', label: 'Children Supported in Full Residential Care' },
      { value: '310+', label: 'Families Reached Through Home Visits & Outreach' },
      { value: '98.4%', label: 'PLE Pass & IEP Progression Rate' },
    ],
    institutions: [
      {
        id: 'imani-ntinda-school',
        name: 'Imani Inclusive Nursery & Primary School — Ntinda',
        type: 'Inclusive Day School (Admissions Open)',
        acceptsOnlineAdmission: true,
        levels: 'Early Childhood (Ages 3–6), Primary P.1 – P.7 & Sensory Learning Unit',
        summary:
          'Our flagship urban inclusive school in Ntinda offering the national UNEB curriculum alongside Uganda Sign Language, Braille literacy, and small-group remedial instruction.',
        phone: '+256 772 410 890',
        email: 'ntinda@icanuganda.org',
        placeId: 'ChIJTxBMsc27fRcRv6uP9fylVGA',
        formattedAddress: 'Ntinda, Kampala, Uganda',
        position: { lat: 0.350605, lng: 32.6157688 },
      },
      {
        id: 'imani-wakiso-academy',
        name: 'Imani Abilities Academy — Wakiso',
        type: 'Inclusive Primary & Vocational Readiness School (Admissions Open)',
        acceptsOnlineAdmission: true,
        levels: 'Nursery, Primary P.1 – P.7, Adaptive Therapies & Practical Life-Skills Unit',
        summary:
          'Purpose-built accessible campus in Wakiso featuring ramped classroom blocks, therapy rooms, adaptive sports grounds, and practical agricultural and craft studios.',
        phone: '+256 701 410 890',
        email: 'wakiso@icanuganda.org',
        placeId: 'ChIJ43ZzARKvfRcR8FQDvaaXZLY',
        formattedAddress: 'Wakiso, Uganda',
        position: { lat: 0.398281, lng: 32.4797444 },
      },
      {
        id: 'imani-mukono-home',
        name: "Imani Children's Home — Mukono",
        type: 'Supported Residential Care & Family Reintegration Centre (Referral Only)',
        acceptsOnlineAdmission: false,
        levels: '24/7 Family-Style Cottages, Rehabilitation, Counseling & Reintegration',
        summary:
          'A loving, fully supported residential home caring for orphaned, abandoned, and high-vulnerability children placed through District Probation & Social Welfare referrals while attending school.',
        phone: '+256 782 905 310',
        email: 'safeguarding@icanuganda.org',
        placeId: 'ChIJpbAJFLfHfRcRcMWeVCv42t0',
        formattedAddress: 'Mukono, Uganda',
        position: { lat: 0.3548655, lng: 32.7520139 },
      },
    ],
    contacts: {
      primaryPhone: '+256 772 410 890',
      secondaryPhone: '+256 701 410 890',
      whatsappNumber: '256772410890',
      whatsappDisplay: '+256 772 410 890',
      generalEmail: 'info@icanuganda.org',
      admissionsEmail: 'admissions@icanuganda.org',
      safeguardingEmail: 'safeguarding@icanuganda.org',
      officeHours: 'Monday – Friday: 8:00 AM – 5:00 PM | Saturday: 9:00 AM – 1:00 PM (EAT)',
      socials: {
        facebook: 'https://facebook.com',
        x: 'https://x.com',
        youtube: 'https://youtube.com',
        instagram: 'https://instagram.com',
      },
    },
    leadership: [
      {
        name: 'Grace Namukasa, M.Ed.',
        role: 'Executive Director & Co-Founder',
        bio: 'Special-needs educator with 18 years of experience advancing inclusive primary schooling and community child-protection networks across Central Uganda.',
      },
      {
        name: 'samuel Kato Lubega',
        displayName: 'Samuel Kato Lubega',
        role: 'Director of Inclusive Academics',
        bio: 'Former UNEB curriculum examiner leading teacher training, Braille/Sign Language integration, and academic quality across both ICAN schools.',
      },
      {
        name: 'Dr. Esther Nabirye',
        role: 'Head of Child Safeguarding & Rehabilitation',
        bio: 'Pediatric rehabilitation specialist coordinating physiotherapy referrals, psychosocial counseling, and residential family-style care at Mukono.',
      },
      {
        name: 'patrick Ochieng, CPA',
        displayName: 'Patrick Ochieng, CPA(U)',
        role: 'Finance, Grants & Stewardship Lead',
        bio: 'Oversees transparent bursary allocation, donor accountability, and community family-strengthening micro-support initiatives.',
      },
    ],
  },

  academics: {
    overview:
      'ICAN combines rigorous Uganda National Examinations Board (UNEB) academic preparation with individualized learning accommodations so every child—including learners with physical, sensory, or neurodevelopmental needs—achieves measurable excellence.',
    pleResults: [
      {
        year: '2026',
        candidates: 68,
        div1: 29,
        div2: 33,
        div3: 5,
        passRate: '98.5%',
        highlight: 'Top candidate scored Aggregate 4; 100% of special-needs candidates transitioned to inclusive secondary or vocational pathways.',
      },
      {
        year: '2025',
        candidates: 62,
        div1: 24,
        div2: 31,
        div3: 6,
        passRate: '98.4%',
        highlight: 'Ranked among top inclusive primary institutions in Wakiso and Nakawa Division for literacy growth.',
      },
      {
        year: '2024',
        candidates: 54,
        div1: 19,
        div2: 28,
        div3: 6,
        passRate: '98.1%',
        highlight: 'First cohort utilizing Uganda Sign Language co-teaching achieved 100% pass rate in Mathematics and Social Studies.',
      },
    ],
    subjectPerformance: [
      { subject: 'English Language & Literacy', distinctionAndCredit: '94%', note: 'Phonics, Braille & large-print reading labs' },
      { subject: 'Mathematics & Problem Solving', distinctionAndCredit: '89%', note: 'Tactile manipulatives & small-group tutorials' },
      { subject: 'Integrated Science & Health', distinctionAndCredit: '92%', note: 'Hands-on garden & discovery experiments' },
      { subject: 'Social Studies & Civic Values', distinctionAndCredit: '95%', note: 'Community heritage & inclusive citizenship' },
    ],
    iepMilestones: [
      { metric: '94%', title: 'Annual IEP Goal Attainment', detail: 'Learners on Individualized Education Plans meeting or exceeding termly literacy, communication, and mobility targets.' },
      { metric: '1 : 12', title: 'Inclusive Teacher-Learner Ratio', detail: 'Co-taught classrooms pairing a subject teacher with a trained Special Educational Needs (SEN) learning assistant.' },
      { metric: '100%', title: 'Post-Primary Transition Support', detail: 'Every P.7 graduate receives placement guidance into partner inclusive secondary schools or technical institutes.' },
    ],
    studentHighlights: [
      { learner: 'Rebecca N. (P.7 — Ntinda Campus)', achievement: 'Aggregate 5 in Mock & National PLE; Regional Junior Science Essay Winner.' },
      { learner: 'Daniel M. (P.7 — Wakiso Campus)', achievement: 'Aggregate 6 utilizing assistive low-vision magnifiers; Mathematics Club Captain.' },
      { learner: 'Amina K. (P.6 — Ntinda Campus)', achievement: '1st Place, Central Uganda Bilingual Poetry & Uganda Sign Language Recital.' },
    ],
  },

  admissions: {
    intakeNotice: 'Term I, Term II & Term III 2027 Admissions Now Open for Ntinda and Wakiso Inclusive Campuses',
    childrensHomePolicy:
      "Important Note on Imani Children's Home (Mukono): Residential placements at our children's home are NOT open via public school application forms. Children enter residential care strictly through official referrals from District Probation & Social Welfare Officers (PSWOs), Police Child & Family Protection Units, and partner child-protection agencies.",
    steps: [
      {
        step: '01',
        title: 'Submit Application & Child Details',
        detail: 'Complete the online application form below (or download the printable form) indicating your preferred school campus and class.',
      },
      {
        step: '02',
        title: 'Campus Visit & Friendly Placement Check',
        detail: 'Meet our headteacher and inclusive learning coordinator for an encouraging, stress-free readiness and accommodation review.',
      },
      {
        step: '03',
        title: 'Bursary / Support Review (Where Needed)',
        detail: 'Vulnerable families and households impacted by disability, HIV/AIDS, or economic hardship may request an ICAN social-worker bursary assessment.',
      },
      {
        step: '04',
        title: 'Admission Letter & Term Onboarding',
        detail: 'Receive your official admission letter, medical/IEP welcome pack, uniform checklist, and term reporting schedule.',
      },
    ],
    requirements: [
      "Copy of the learner's birth certificate or immunization card",
      'Two recent passport-size photographs of the learner',
      'Previous school report card or transfer note (for P.2 – P.6 applicants)',
      'Parent or legal guardian National ID / Refugee ID / Passport copy',
      'Any prior medical, audiology, vision, or therapy notes (optional, to help us prepare classroom accommodations)',
    ],
    feesStructure: [
      {
        section: 'Early Childhood / Nursery (Baby, Middle, Top)',
        tuitionUgx: '320,000',
        includes: 'Tuition, mid-morning porridge, hot lunch, and sensory play materials',
      },
      {
        section: 'Lower Primary (P.1 – P.3)',
        tuitionUgx: '380,000',
        includes: 'Tuition, hot lunch, library books, and continuous assessment materials',
      },
      {
        section: 'Upper Primary (P.4 – P.7)',
        tuitionUgx: '450,000',
        includes: 'Tuition, hot lunch, practical science lab sessions, and revision workshops',
      },
      {
        section: 'Inclusive SEN & Therapy Support Unit',
        tuitionUgx: 'Subsidized (70%–100% Bursary)',
        includes: 'IEP specialist co-teaching, speech/physio coordination, and assistive learning tools supported by ICAN donors',
      },
    ],
    documents: [
      {
        title: 'ICAN 2027 Inclusive Schools Prospectus',
        size: 'PDF • 2 Pages',
        description: 'Complete overview of our two inclusive schools, curriculum, safeguarding standards, and campus facilities.',
        href: '/documents/ican-school-prospectus-2027.pdf',
      },
      {
        title: '2027 Termly Fees & Bursary Policy',
        size: 'PDF • 1 Page',
        description: 'Detailed UGX termly fee schedule, meal inclusions, and vulnerability scholarship application criteria.',
        href: '/documents/ican-fees-and-bursary-structure-2027.pdf',
      },
      {
        title: 'Admissions & Special-Needs Checklist',
        size: 'PDF • 1 Page',
        description: 'Document checklist for parents/guardians and accommodation intake notes for special-needs learners.',
        href: '/documents/ican-inclusive-admissions-checklist.pdf',
      },
    ],
  },

  gallery: {
    photos: [
      {
        id: 'photo-classroom',
        title: 'Collaborative Inclusive Primary Classroom',
        category: 'Inclusive Classrooms',
        campus: 'Ntinda Campus',
        image: '/images/inclusive-classroom.jpg',
        caption: 'Learners with and without physical disabilities working together with tactile numeracy blocks and guided teacher mentorship.',
      },
      {
        id: 'photo-courtyard',
        title: 'Barrier-Free Ramped Campus Courtyard',
        category: 'Campus & Facilities',
        campus: 'Wakiso Campus',
        image: '/images/campus-courtyard.jpg',
        caption: 'Purpose-built single-story brick classrooms with gentle wheelchair ramps, handrails, and shaded walkways.',
      },
      {
        id: 'photo-clubs',
        title: 'Creative Painting & Traditional Drumming Veranda',
        category: 'Arts & Sports',
        campus: 'Wakiso Campus',
        image: '/images/clubs-arts-sports.jpg',
        caption: 'Afternoon visual arts and Ugandan percussion ensemble nurturing confidence, motor coordination, and joyful self-expression.',
      },
      {
        id: 'photo-library',
        title: 'Reading & STEM Makers Mentorship Room',
        category: 'Inclusive Classrooms',
        campus: 'Ntinda Campus',
        image: '/images/library-mentorship.jpg',
        caption: 'Small-group reading, craft engineering, and life-skills mentorship in our sunny campus library.',
      },
      {
        id: 'photo-outreach',
        title: 'Family Strengthening & Caregiver Gathering',
        category: 'Community Outreach',
        campus: 'All Institutions',
        image: '/images/community-outreach.jpg',
        caption: 'Parents, caregivers, and ICAN social workers meeting during our termly family empowerment and home-visit review day.',
      },
    ],
    videoStories: [
      {
        id: 'reel-campus-walkthrough',
        title: 'Inside ICAN: Two Inclusive Schools & One Loving Home',
        duration: '01:15 Guided Visual Reel',
        summary: 'Take a guided chapter walkthrough across our accessible classrooms, creative verandas, and family outreach spaces.',
        chapters: [
          {
            heading: 'Barrier-Free Learning Spaces',
            caption: 'Every classroom block at Ntinda and Wakiso is built with wide doorways, smooth ramps, and natural daylight.',
            image: '/images/campus-courtyard.jpg',
          },
          {
            heading: 'Every Child Learning Side by Side',
            caption: 'Individualized Education Plans and tactile teaching tools ensure no child is left behind regardless of ability.',
            image: '/images/inclusive-classroom.jpg',
          },
          {
            heading: 'Mentorship, Reading & Life Skills',
            caption: 'Dedicated mentors build literacy, curiosity, and practical independence in small supportive groups.',
            image: '/images/library-mentorship.jpg',
          },
        ],
      },
      {
        id: 'reel-talents-community',
        title: 'Talents, Music & Community Family Strengthening',
        duration: '01:00 Guided Visual Reel',
        summary: 'See how music, visual arts, and parent support circles restore hope and strengthen households across Central Uganda.',
        chapters: [
          {
            heading: 'Discovering Gifts Through Music & Art',
            caption: 'Traditional drumming, painting, and adaptive sports help learners celebrate their unique abilities.',
            image: '/images/clubs-arts-sports.jpg',
          },
          {
            heading: 'Walking Alongside Families',
            caption: 'Through home visits and caregiver circles, ICAN supports families impacted by disability, HIV/AIDS, and economic hardship.',
            image: '/images/community-outreach.jpg',
          },
        ],
      },
    ],
  },

  clubs: [
    {
      name: 'Traditional Music, Drumming & Dance Ensemble',
      schedule: 'Wednesdays & Fridays • 3:30 PM',
      campus: 'Ntinda & Wakiso Campuses',
      description: 'Celebrates Ugandan cultural heritage through percussion, choir harmonies, movement therapy, and inclusive stage performances.',
      highlight: 'Performed at the 2026 Kampala Inclusive Schools Cultural Festival.',
    },
    {
      name: 'Visual Arts, Crafts & Practical Tailoring Club',
      schedule: 'Tuesdays & Thursdays • 3:30 PM',
      campus: 'Wakiso Campus',
      description: 'Canvas painting, beadwork, paper craft, and introductory sewing skills building fine-motor strength and creative confidence.',
      highlight: 'Annual parent exhibition raises scholarship support for assistive materials.',
    },
    {
      name: 'Unified & Adaptive Sports Club',
      schedule: 'Thursdays • 3:45 PM & Saturdays • 9:30 AM',
      campus: 'Ntinda & Wakiso Campuses',
      description: 'Sitting volleyball, unified five-a-side football, boccia, and adapted track athletics designed so every child competes safely.',
      highlight: 'Hosted 6 partner schools for the Annual Abilities Friendship Shield.',
    },
    {
      name: 'Debate, Storytelling & Uganda Sign Language Club',
      schedule: 'Mondays • 3:30 PM',
      campus: 'Ntinda Campus',
      description: 'Public speaking, reading buddies, and conversational Uganda Sign Language (USL) so hearing and deaf peers communicate fluently.',
      highlight: '85% of Upper Primary pupils know foundational Uganda Sign Language greetings and classroom signs.',
    },
    {
      name: 'School Kitchen Garden & Green Stewardship Club',
      schedule: 'Wednesdays • 3:30 PM',
      campus: 'Wakiso & Mukono Grounds',
      description: 'Raised accessible vegetable beds teaching sustainable urban farming, nutrition, and environmental care.',
      highlight: 'Harvests fresh greens, tomatoes, and pumpkins supplementing campus meals.',
    },
    {
      name: 'Junior Science, ICT & Assistive Makers Club',
      schedule: 'Fridays • 2:45 PM',
      campus: 'Ntinda & Wakiso Campuses',
      description: 'Simple renewable-energy models, typing literacy with screen-readers, and hands-on problem solving using local materials.',
      highlight: 'Built low-cost cardboard hydraulic models and tactile geography maps.',
    },
  ],

  community: {
    staffProfiles: [
      {
        name: 'Harriet Namusoke',
        role: 'Headteacher — Ntinda Inclusive Campus',
        department: 'School Administration',
        focus: '14 years leading inclusive primary teaching teams, parent partnerships, and UNEB examination readiness.',
      },
      {
        name: 'Moses Ssempijja',
        role: 'Headteacher — Wakiso Abilities Academy',
        department: 'School Administration',
        focus: 'Specializes in barrier-free school management, life-skills workshops, and assistive classroom adaptations.',
      },
      {
        name: 'Sr. Florence Akello',
        role: "Matron & Residential Care Lead — Mukono Children's Home",
        department: 'Residential Care & Safeguarding',
        focus: 'Coordinates loving family-style cottage caregivers, nutrition, healthcare checkups, and child protection standards.',
      },
      {
        name: 'Ronald Mugisha, BSW',
        role: 'Senior Social Worker & Family Outreach Officer',
        department: 'Community Outreach',
        focus: 'Leads home visits, caregiver counseling, HIV/AIDS household resilience linkages, and family reintegration.',
      },
      {
        name: 'Prossy Nandutu',
        role: 'Special Educational Needs & USL Coordinator',
        department: 'Inclusive Support Team',
        focus: 'Certified Uganda Sign Language interpreter and IEP specialist supporting learners across P.1 to P.7.',
      },
      {
        name: 'David Okello',
        role: 'Visiting Pediatric Physiotherapist',
        department: 'Rehabilitation & Referrals',
        focus: 'Conducts weekly mobility reviews, posture seating adjustments, and referral linkages with rehabilitation hospitals.',
      },
    ],
    familyPrograms: [
      {
        title: 'Safe Support & Home Visits',
        detail: 'Monthly social-worker visits to vulnerable households to monitor child wellbeing, school attendance, and home accessibility.',
      },
      {
        title: 'HIV/AIDS & Post-COVID Family Resilience Circles',
        detail: 'Peer counseling, nutrition linkages, adherence encouragement, and emergency school-fee relief for affected caregivers.',
      },
      {
        title: 'Parents of Children with Special Needs Network',
        detail: 'Practical monthly workshops reducing stigma and training parents on home-based therapy exercises and positive safeguarding.',
      },
    ],
    upcomingEvents: [
      { date: '25 Jan 2027', title: 'New Parents Orientation & IEP Planning Day', location: 'Ntinda & Wakiso Campuses' },
      { date: '01 Feb 2027', title: 'Term I 2027 Official Opening Day', location: 'Both Inclusive Schools' },
      { date: '14 Mar 2027', title: 'Community Paediatric Rehab & Hearing/Vision Screening Camp', location: 'Wakiso Abilities Academy' },
      { date: '18 Apr 2027', title: 'Annual Inclusive Sports & Talents Celebration', location: 'Wakiso Sports Grounds' },
    ],
  },

  news: [
    {
      id: 'news-2027-admissions',
      date: '15 December 2026',
      category: 'Admissions Notice',
      urgent: true,
      title: '2027 Term I Admissions & Special-Needs Bursary Assessments Open',
      summary:
        'Applications are now open for Nursery and Primary P.1–P.6 at our Ntinda and Wakiso inclusive campuses. Early functional assessments run Mondays to Fridays.',
      body:
        'Imani Children’s Abilities Network (ICAN) invites parents and guardians to apply for the 2027 academic year across our Ntinda and Wakiso inclusive schools. Class sizes are intentionally capped so every learner receives individualized attention. Families requiring special-needs assistive accommodations or vulnerability bursary consideration are encouraged to book a free morning assessment with our inclusive support team.',
    },
    {
      id: 'news-ple-milestone',
      date: '04 December 2026',
      category: 'Academic Achievement',
      urgent: false,
      title: 'ICAN Celebrates Strong Candidate Transition & Inclusive Literacy Gains',
      summary:
        'Our outgoing Primary Seven cohort recorded a 98.5% pass rate alongside 94% annual IEP milestone attainment across both schools.',
      body:
        'Through co-taught classrooms, tactile Mathematics kits, and dedicated afternoon reading mentorship, ICAN learners continue to demonstrate that inclusive classrooms elevate every pupil. Our transition counselors are now accompanying all graduating special-needs learners and their guardians through secondary and vocational placement interviews.',
    },
    {
      id: 'news-rehab-outreach',
      date: '22 November 2026',
      category: 'Community Outreach',
      urgent: false,
      title: '42 Children Receive Custom Mobility Aids & Physiotherapy Referrals',
      summary:
        'In partnership with Ugandan pediatric rehabilitation specialists, ICAN completed community home visits across Wakiso and Mukono.',
      body:
        'During our November outreach drive, ICAN social workers and visiting therapists fitted 42 children with adjusted wheelchairs, standing frames, and assistive hearing/vision aids while training 65 caregivers on home-based mobility exercises and child safeguarding.',
    },
    {
      id: 'news-family-strengthening',
      date: '08 November 2026',
      category: 'Family Strengthening',
      urgent: false,
      title: 'Caregiver Livelihood & Nutrition Support Reaches 120 Households',
      summary:
        'Targeted household resilience packages and kitchen-garden seedlings distributed to families impacted by HIV/AIDS and economic shocks.',
      body:
        'Recognizing that children thrive best within strong, stable families, ICAN’s family-strengthening program delivered nutrition starter kits, urban vegetable seedlings, and savings-circle training to 120 vulnerable caregiver households across Kampala, Wakiso, and Mukono.',
    },
  ],

  payments: {
    notice:
      'Sample demonstration payment channels configured for mobile-money donations and child sponsorship. All channels will be editable directly inside the upcoming ICAN Admin Portal.',
    accountHolder: "Imani Children's Abilities Network (ICAN)",
    channels: [
      {
        id: 'mtn-momo',
        provider: 'MTN Mobile Money (MoMoPay)',
        badgeColor: 'gold',
        merchantCode: '548920',
        phoneNumber: '+256 772 410 890',
        accountName: 'ICAN UGANDA CBO',
        ussdSteps: [
          'Dial *165*3# on your MTN line (or open the MTN MoMo App)',
          'Enter Sample Merchant Code: 548920',
          'Enter your contribution amount in UGX and reference (e.g. "Bursary" or "Meals")',
          'Confirm account name "ICAN UGANDA CBO" and enter your MoMo PIN',
        ],
      },
      {
        id: 'airtel-money',
        provider: 'Airtel Money Uganda',
        badgeColor: 'crimson',
        merchantCode: '4398110',
        phoneNumber: '+256 701 410 890',
        accountName: 'ICAN UGANDA CBO',
        ussdSteps: [
          'Dial *185*9# on your Airtel line (or open the MyAirtel App)',
          'Enter Sample Merchant ID: 4398110',
          'Enter your contribution amount in UGX and optional reference',
          'Verify "ICAN UGANDA CBO" and confirm with your Airtel Money PIN',
        ],
      },
    ],
    impactExamples: [
      { amountUgx: 'UGX 50,000', impact: 'Provides Braille paper, tactile learning aids, or classroom stationery for two learners for a full term.' },
      { amountUgx: 'UGX 150,000', impact: 'Supports hot nutritious school lunches and porridge for a vulnerable child for an entire term.' },
      { amountUgx: 'UGX 380,000', impact: 'Sponsors a full term of inclusive primary tuition and therapy coordination for a child in need.' },
    ],
  },
};

const commonLocationServices = [
  'Family Practice & Walk-in Care',
  "Women's Health Care",
  "Driver's Medical"
]

/**
 * Regular hours for one clinic. Weekday closing time differs by clinic; Saturday (10–3) and Sunday (closed) are shared.
 * `closes` is 24-hour ("17:00") for structured data; `closesLabel` is the display text ("5:00 p.m.").
 */
function clinicHoursClosingAt(closes: string, closesLabel: string) {
  return [
    { days: 'Monday to Friday', hours: `9:00 a.m. to ${closesLabel}`, dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:00', closes },
    { days: 'Saturday', hours: '10:00 a.m. to 3:00 p.m.', dayOfWeek: 'Saturday', opens: '10:00', closes: '15:00' },
    { days: 'Sunday', hours: 'Closed' }
  ] as const
}

/** Verified weekday hours per clinic. */
export const clinicHoursBySlug = {
  lewisburg: clinicHoursClosingAt('19:00', '7:00 p.m.'),
  'griffin-road-medical-clinic': clinicHoursClosingAt('18:30', '6:30 p.m.'),
  fairview: clinicHoursClosingAt('17:00', '5:00 p.m.'),
  northmount: clinicHoursClosingAt('17:00', '5:00 p.m.'),
  'centre-street-north-medical-clinic': clinicHoursClosingAt('17:00', '5:00 p.m.')
}

/** Shared weekend hours, for copy that applies to every clinic. */
export const saturdayHours = '10:00 a.m. to 3:00 p.m.'

export const clinicHoursSummary =
  'Monday to Friday from 9:00 a.m., closing at 7:00 p.m. at Lewisburg, 6:30 p.m. at Griffin Road and 5:00 p.m. at Fairview, Northmount and Centre Street; Saturday 10:00 a.m. to 3:00 p.m.; Sunday closed.'
/** Per-clinic walk-in wording, so cards don't imply every clinic offers the same thing. */
export function getWalkInLabel(walkIns: 'accepted' | 'call-ahead') {
  return walkIns === 'accepted' ? 'Walk-ins accepted, subject to daily capacity' : 'Call ahead to check walk-in availability'
}

export const walkInCapacityNotice = 'Walk-ins are available, subject to daily capacity and provider availability.'

export function formatCompactClinicHours(hours: string) {
  return hours.replaceAll(':00 ', ' ').replace(' to ', '–')
}

const serviceCategories = {
  aesthetics: 'Aesthetics',
  internalMedicine: 'Internal Medicine',
  familyPractice: 'Family Practice',
  womensHealth: "Women's Health",
  mensHealth: "Men's Health",
  pediatrics: 'Pediatric Care',
  homeCare: 'Zomak Home Care'
} as const

export const serviceCategoryOrder = [
  serviceCategories.aesthetics,
  serviceCategories.internalMedicine,
  serviceCategories.familyPractice,
  serviceCategories.womensHealth,
  serviceCategories.mensHealth,
  serviceCategories.pediatrics,
  serviceCategories.homeCare
] as const

export const serviceCategorySlugs: Record<(typeof serviceCategoryOrder)[number], string> = {
  [serviceCategories.aesthetics]: 'aesthetics',
  [serviceCategories.internalMedicine]: 'internal-medicine',
  [serviceCategories.familyPractice]: 'family-practice',
  [serviceCategories.womensHealth]: 'womens-health',
  [serviceCategories.mensHealth]: 'mens-health',
  [serviceCategories.pediatrics]: 'pediatric-care',
  [serviceCategories.homeCare]: 'zomak-home-care'
}

export const getServiceCategorySlug = (category: string) =>
  serviceCategorySlugs[category as (typeof serviceCategoryOrder)[number]]

export const getServiceCategoryBySlug = (slug: string) =>
  serviceCategoryOrder.find((category) =>
    serviceCategorySlugs[category] === slug
  )

export const locations = [
  {
    name: 'Zomak Medical Clinic - Griffin Road',
    shortName: 'Griffin Road',
    slug: 'griffin-road-medical-clinic',
    pageTitle: 'Walk-In Clinic in Cochrane | Zomak Griffin Road',
    metaDescription:
      'Walk-in clinic and family doctors in Cochrane at Zomak Griffin Road, with same-day care, medical aesthetics and referral-based internal medicine.',
    h1: 'Walk-In and Family Medical Clinic in Cochrane',
    introduction:
      'Zomak Medical Clinic Griffin Road provides walk-in care, family medicine and same-day medical care in Cochrane. Dr. Abimbola Uwaoluetan is accepting new patients and walk-ins, while Dr. Rose Kalu, Dr. Ijeoma Ofoto and Dr. Anderimam Waquong accept patients on a case-by-case basis. Contact the clinic to confirm availability.',
    localCareHeading: 'Walk-in clinic and family doctors in Cochrane',
    localCareDescription:
      'Griffin Road combines everyday primary care with selected services available at this location, including medical aesthetics. Internal medicine consultations are arranged by referral, with the appointment location and timing confirmed after review.',
    summary:
      'Family medicine in Cochrane, plus medical aesthetics and referral-based internal medicine.',
    address: '239 Griffin Rd E, #2145',
    city: 'Cochrane',
    province: 'AB',
    postalCode: 'T4C 2B9',
    phone: '403-513-6040',
    email: 'griffinroad@zomak.ca',
    fax: '587-515-2507',
    status: 'Active',
    walkInStatus: 'Call to confirm walk-in availability',
    waitTime: '',
    hours: clinicHoursBySlug['griffin-road-medical-clinic'],
    heroImageUrl: '/images/locations/griffin-road-photo-storefront-sign.webp',
    heroImageAlt: 'Griffin Road Med Clinic sign above the entrance in Cochrane',
    cardImageUrl: '/images/locations/griffin-road-photo-storefront-sign.webp',
    cardImageAlt: 'Griffin Road Med Clinic storefront in Cochrane',
    // 'accepted' = a physician here is listed as taking walk-ins; 'call-ahead' = availability not confirmed. Confirm with Zomak.
    walkIns: 'accepted' as 'accepted' | 'call-ahead',
    faqs: [
      {
        question: 'Is a family doctor accepting new patients at Griffin Road?',
        answer:
          'Dr. Abimbola Uwaoluetan is accepting new patients and walk-ins. Patient acceptance by Dr. Rose Kalu, Dr. Ijeoma Ofoto and Dr. Anderimam Waquong is assessed by the clinic on a case-by-case basis.'
      },
      {
        question: 'Are medical aesthetics available at Griffin Road?',
        answer:
          'Yes. Griffin Road is the current Zomak location for medical aesthetics. Review the Medical Aesthetics section or contact the clinic for consultation and booking information.'
      },
      {
        question: 'How do I access internal medicine at Griffin Road?',
        answer:
          'Internal medicine consultations with Dr. Izuchukwu Ezeh require a referral. The appointment location and timing are confirmed after the referral is reviewed.'
      }
    ],
    services: [...commonLocationServices, 'Internal Medicine Specialist Care', 'Botox', 'Fillers', 'PRP Treatment for Hair and Facials', 'Vampire Breast Lift', 'Vampire Wing Lift']
  },
  {
    name: 'Zomak Medical Clinic - Centre St',
    shortName: 'Centre Street',
    slug: 'centre-street-north-medical-clinic',
    pageTitle: 'Family Practice and IRCC Exams in Calgary | Zomak Centre Street',
    metaDescription:
      'Zomak Centre Street in north Calgary offers family practice, Canadian immigration medical exams (IRCC), and international visa medicals. Call ahead for walk-in availability.',
    h1: 'Family practice, immigration and visa medicals at Centre Street',
    introduction:
      'At Zomak’s Centre Street clinic in north Calgary, family doctors see patients for checkups and follow-up visits. If you’re looking for a regular family doctor, several are accepting new patients. You can also book a medical exam with an IRCC panel physician for a Canadian immigration application, or arrange an international visa medical.',
    localCareHeading: 'IRCC panel physician and immigration medical exams in Calgary',
    localCareDescription:
      'Patients can contact Centre Street for family medicine, walk-in availability and immigration-exam preparation. Required laboratory testing and X-rays are completed at partner facilities approximately ten minutes away, not inside the clinic.',
    summary:
      'Family medicine, Canadian immigration exams and international visa medicals in North Calgary.',
    address: '6213 Centre St NW Suite 10',
    city: 'Calgary',
    province: 'AB',
    postalCode: 'T2K 0V2',
    phone: '403-906-0210',
    email: 'info@csnmc.ca',
    fax: '403-538-6747',
    status: 'Active',
    walkInStatus: 'Call to confirm walk-in availability',
    waitTime: '',
    hours: clinicHoursBySlug['centre-street-north-medical-clinic'],
    heroImageUrl: '/images/locations/centre-street-reception.webp',
    heroImageAlt: 'Reception desk and waiting area at Zomak Centre Street',
    // Consistent, high-resolution reception/waiting-area photo used on clinic cards across the site.
    cardImageUrl: '/images/locations/zomak-reception-front-desk.jpg',
    cardImageAlt: 'Front desk team at Zomak Centre Street',
    // 'accepted' = a physician here is listed as taking walk-ins; 'call-ahead' = availability not confirmed. Confirm with Zomak.
    walkIns: 'call-ahead' as 'accepted' | 'call-ahead',
    faqs: [
      {
        question: 'Can I book an immigration or visa medical at Centre Street?',
        answer:
          'Yes. You can book a Canadian immigration medical exam with an IRCC panel physician or arrange an international visa medical at Centre Street.'
      },
      {
        question: 'Are Centre Street family physicians accepting new patients?',
        answer:
          'Some Centre Street family physicians are accepting new patients. Check the physician directory or call the clinic to confirm registration and appointment availability.'
      },
      {
        question: 'Where are laboratory tests and X-rays completed?',
        answer:
          'Required laboratory testing and X-rays are completed at partner facilities approximately ten minutes away. The clinic provides instructions based on the examination requirements.'
      }
    ],
    services: [...commonLocationServices, 'Visa Medical Experts', 'Medical Piercings', 'Panel Physician Appointments', 'Internal Medicine Specialist Care']
  },
  {
    name: 'Zomak Medical Clinic - Lewisburg',
    shortName: 'Lewisburg',
    slug: 'lewisburg',
    pageTitle: 'Family Doctors Accepting New Patients in NE Calgary | Zomak Lewisburg',
    metaDescription:
      'Family doctors accepting new patients and walk-in care at Zomak Lewisburg in northeast Calgary, near Livingston, Lewiston, Keystone Creek and Carrington.',
    h1: 'Family Doctors Accepting New Patients and Walk-ins at Zomak Lewisburg',
    introduction:
      'Zomak Medical Clinic Lewisburg is a family practice and walk-in clinic serving Lewisburg, Lewiston, Livingston, Carrington, Ambleton, Keystone Creek and surrounding Northwest and Northeast Calgary communities. Dr. Ngozi Ohaka-Ibe and Dr. Yetunde Agbeja are accepting new patients. Contact the clinic to register or confirm same-day walk-in availability.',
    localCareHeading: 'Family doctors accepting new patients in NE Calgary',
    localCareDescription:
      'Lewisburg patients can register with a family physician, call about same-day walk-in capacity or start a referral through the clinic. The location serves growing communities on both sides of Calgary’s north-central corridor.',
    summary:
      'Family medicine in Northeast Calgary, plus referral-based internal medicine.',
    address: '1100 140 Ave NE, Unit 220',
    city: 'Calgary',
    province: 'AB',
    postalCode: 'T3P 0T7',
    phone: '403-255-8200',
    email: 'lewisburginfo@zomak.ca',
    fax: '403-906-4775',
    status: 'Active',
    walkInStatus: 'Call to confirm walk-in availability',
    waitTime: '',
    hours: clinicHoursBySlug['lewisburg'],
    heroImageUrl: '/images/locations/lewisburg-hero.jpg',
    heroImageAlt: 'Reception desk and Zomak Medical Clinic logo at Lewisburg',
    // Consistent, high-resolution reception/waiting-area photo used on clinic cards across the site.
    cardImageUrl: '/images/locations/lewisburg-reception.jpg',
    cardImageAlt: 'Bright waiting room at Zomak Lewisburg',
    // 'accepted' = a physician here is listed as taking walk-ins; 'call-ahead' = availability not confirmed. Confirm with Zomak.
    walkIns: 'accepted' as 'accepted' | 'call-ahead',
    faqs: [
      {
        question: 'Which Lewisburg family doctors are accepting new patients?',
        answer:
          'Dr. Ngozi Ohaka-Ibe and Dr. Yetunde Agbeja are accepting new family-practice patients at Zomak Lewisburg.'
      },
      {
        question: 'Does Zomak Lewisburg accept walk-ins?',
        answer:
          'Yes, subject to daily capacity and provider availability. Contact the clinic to confirm same-day walk-in availability before travelling.'
      },
      {
        question: 'Which communities does the Lewisburg clinic serve?',
        answer:
          'The clinic serves Lewisburg, Lewiston, Livingston, Carrington, Ambleton, Keystone Creek and surrounding Northwest and Northeast Calgary communities.'
      }
    ],
    services: [...commonLocationServices, 'Internal Medicine Specialist Care']
  },
  {
    name: 'Zomak Medical Clinic - Northmount',
    shortName: 'Northmount',
    slug: 'northmount',
    pageTitle: 'Walk-In Clinic in Northwest Calgary | Zomak Northmount',
    metaDescription:
      'Zomak Northmount is a walk-in and family medical clinic in NW Calgary, with family doctors accepting patients and referral-based pediatric and internal medicine care.',
    h1: 'Walk-In and Family Medical Clinic in Northwest Calgary',
    introduction:
      'Zomak Medical Clinic Northmount provides walk-in and family medical care in Northwest Calgary. Dr. Fatima Yerima Bulama and Dr. Kehinde S. King-Kaka are accepting new patients and walk-ins. Referral-based pediatric care is provided by Dr. Chika Olijo, who rotates between Northmount and Fairview, while Dr. Izuchukwu Ezeh rotates across all five Zomak locations for internal medicine consultations.',
    localCareHeading: 'Walk-in clinic and family doctors in NW Calgary',
    localCareDescription:
      'Northmount supports ongoing family medicine and same-day concerns, subject to daily capacity. Pediatric and internal medicine consultations require referrals, and specialist appointment details are confirmed after review.',
    summary:
      'Family medicine in Northwest Calgary, plus referral-based pediatric care and internal medicine.',
    address: '555 Northmount Dr NW',
    city: 'Calgary',
    province: 'AB',
    postalCode: 'T2K 3J3',
    phone: '403-250-2150',
    email: 'northmount@zomak.ca',
    fax: '403-538-6747',
    status: 'Active',
    walkInStatus: 'Call to confirm walk-in availability',
    waitTime: '',
    hours: clinicHoursBySlug['northmount'],
    heroImageUrl: '/images/locations/northmount-waiting-room.jpg',
    heroImageAlt: 'Bright waiting room with red chairs and large front windows at Zomak Northmount',
    // Consistent, high-resolution reception/waiting-area photo used on clinic cards across the site.
    cardImageUrl: '/images/locations/northmount-waiting-room.jpg',
    cardImageAlt: 'Waiting room with red chairs at Zomak Northmount',
    // 'accepted' = a physician here is listed as taking walk-ins; 'call-ahead' = availability not confirmed. Confirm with Zomak.
    walkIns: 'accepted' as 'accepted' | 'call-ahead',
    faqs: [
      {
        question: 'Which Northmount family doctors are accepting new patients?',
        answer:
          'Dr. Fatima Yerima Bulama and Dr. Kehinde S. King-Kaka are accepting new family-practice patients and walk-ins at Northmount.'
      },
      {
        question: 'How is pediatric care arranged at Northmount?',
        answer:
          'Pediatric care with Dr. Chika Olijo is available by referral. Dr. Olijo rotates between Northmount and Fairview, and referrals may be initiated through any Zomak clinic.'
      },
      {
        question: 'Is internal medicine available as a walk-in service?',
        answer:
          'No. Internal medicine consultations with Dr. Izuchukwu Ezeh require a referral. Appointment location and timing are confirmed after referral review.'
      }
    ],
    services: [...commonLocationServices, 'Pediatric Care', 'Internal Medicine Specialist Care']
  },
  {
    name: 'Zomak Medical Clinic - Fairview',
    shortName: 'Fairview',
    slug: 'fairview',
    pageTitle: 'Walk-In Clinic in Southeast Calgary | Zomak Fairview',
    metaDescription:
      'Walk-in clinic and family doctors accepting new patients in SE Calgary at Zomak Fairview, near Chinook, Haysboro and Acadia, plus referral-based pediatric care.',
    h1: 'Walk-In and Family Medical Clinic in Southeast Calgary',
    introduction:
      'Zomak Medical Clinic Fairview provides walk-in and family medical care in Southeast Calgary near Chinook, Haysboro and Acadia. Dr. Oloko Abdulmujeeb Olugbenga is accepting new family-practice patients. Dr. Chika Olijo also rotates through Fairview for referral-based pediatric care. Internal medicine consultations with Dr. Izuchukwu Ezeh are arranged after referral review.',
    localCareHeading: 'Walk-in clinic and family doctors in SE Calgary',
    localCareDescription:
      'Fairview offers ongoing family medicine and walk-in access for nearby Southeast Calgary communities. Call the clinic to confirm current walk-in capacity, family-doctor registration or the next step for a specialist referral.',
    summary:
      'Family medicine in Southeast Calgary, plus referral-based pediatric care and internal medicine.',
    address: '7640 Fairmount Dr SE',
    city: 'Calgary',
    province: 'AB',
    postalCode: 'T2H 0X9',
    phone: '403-251-2690',
    email: 'fairview@zomak.ca',
    fax: '403-251-2695',
    status: 'Active',
    walkInStatus: 'Call to confirm walk-in availability',
    waitTime: '',
    hours: clinicHoursBySlug['fairview'],
    heroImageUrl: '/images/locations/fairview-hero.jpg',
    heroImageAlt: 'Reception desk and branded sign at Zomak Medical Clinic in Fairview',
    // Consistent, high-resolution reception/waiting-area photo used on clinic cards across the site.
    cardImageUrl: '/images/locations/fairview-hero.jpg',
    cardImageAlt: 'Reception desk and Zomak sign at Fairview',
    // 'accepted' = a physician here is listed as taking walk-ins; 'call-ahead' = availability not confirmed. Confirm with Zomak.
    walkIns: 'call-ahead' as 'accepted' | 'call-ahead',
    faqs: [
      {
        question: 'Is a Fairview family doctor accepting new patients?',
        answer:
          'Yes. Dr. Oloko Abdulmujeeb Olugbenga is accepting new family-practice patients at Zomak Fairview.'
      },
      {
        question: 'Does Dr. Chika Olijo provide pediatric care at Fairview?',
        answer:
          'Yes, by referral. Dr. Olijo rotates between Fairview and Northmount, and pediatric referrals may be initiated through any Zomak clinic location.'
      },
      {
        question: 'Can I walk in for an internal medicine consultation?',
        answer:
          'No. Internal medicine with Dr. Izuchukwu Ezeh is referral only. The appointment location and timing are confirmed after referral review.'
      }
    ],
    services: [...commonLocationServices, 'Pediatric Care', 'Internal Medicine Specialist Care']
  }
]

export const services = [
  {
    title: 'Visa Medical Experts',
    slug: 'visa-medical-experts',
    category: serviceCategories.familyPractice,
    image:
      'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=2000&q=80',
    summary:
      'Specializing in visa medical exams, we help patients prepare required health documentation efficiently and accurately.',
    details:
      'Zomak completes the clinical examination and documentation at Centre Street. Required laboratory testing and X-rays are completed at partner facilities approximately ten minutes away.',
    bestFor: ['Immigration medical forms', 'Work or school requirements', 'Travel documentation'],
    whatToBring: ['Government-issued photo ID', 'Required forms or case documents', 'Medication list and relevant medical records'],
    visitFlow: ['Document review and intake', 'Provider assessment', 'Partner-facility testing and follow-up instructions'],
    faq: [
      {
        question: 'Do I need to bring paperwork?',
        answer:
          'Yes. Bring all forms, case numbers, or instructions connected to the medical exam so the clinic can confirm requirements.'
      },
      {
        question: 'How long does the process take?',
        answer:
          'Timing depends on the type of exam and whether additional testing or documentation is required.'
      },
      {
        question: 'Can I book if I am unsure which forms are required?',
        answer:
          'Yes. Bring any instructions you have received, and the clinic team can help review what may be needed for the visit.'
      },
      {
        question: 'Will I need follow-up testing?',
        answer:
          'Some exams may require additional testing or documentation. Required laboratory testing and X-rays are completed at partner facilities approximately ten minutes away.'
      }
    ]
  },
  {
    title: 'Medical Piercings',
    slug: 'medical-piercings',
    category: 'Centre St Services',
    image:
      '/images/services/medical-piercing-hero.jpg', // Unsplash photo-1671644730555-916aa8d8157f (Ruan Richard Rodrigues), Unsplash License
    summary:
      'Medical piercing services performed by trained professionals in a clean clinical environment.',
    details:
      'A clinic-based approach for patients who want piercing support with attention to cleanliness, preparation, and aftercare.',
    bestFor: ['Ear piercings', 'Patients who prefer a clinical setting', 'Aftercare guidance'],
    whatToBring: ['Photo ID', 'Guardian consent when required', 'Any allergy or skin sensitivity details'],
    visitFlow: ['Placement review', 'Sterile preparation', 'Piercing and aftercare instructions'],
    faq: [
      {
        question: 'Is aftercare explained?',
        answer:
          'Yes. Patients receive aftercare guidance before leaving so they know how to care for the piercing at home.'
      },
      {
        question: 'Can children receive medical piercings?',
        answer:
          'Guardian requirements may apply. Contact the clinic before booking to confirm age and consent details.'
      },
      {
        question: 'What should I avoid before the appointment?',
        answer:
          'Avoid applying lotions or products around the piercing area before the visit unless the clinic gives different instructions.'
      },
      {
        question: 'What if I have metal sensitivities?',
        answer:
          'Tell the clinic team about any allergies or sensitivities before the procedure so they can review appropriate options.'
      }
    ]
  },
  {
    title: 'Pediatric Care',
    slug: 'pediatric-care',
    category: serviceCategories.pediatrics,
    image:
      'https://images.unsplash.com/photo-1609220136736-443140cffec6?auto=format&fit=crop&w=1600&q=85',
    summary:
      "Friendly healthcare for infants, children, and adolescents, including routine checkups and family guidance.",
    details:
      'Specialist care for children and families focused on growth, development, symptoms and follow-up.',
    bestFor: ['Newborn & infant care', 'ADHD assessment & management', 'Autism spectrum assessment and support', 'Growth & development support', 'Acute and chronic illness management for infants, children and adolescents'],
    whatToBring: ['Health card or ID', 'Medication and allergy list', 'Vaccine records or previous visit notes'],
    visitFlow: ['A healthcare provider sends a referral for review', 'Pediatric assessment', 'Care plan and follow-up'],
    faq: [
      {
        question: 'What should parents prepare?',
        answer:
          'Bring notes about symptoms, medication details, vaccine records, and any questions you want answered during the visit.'
      },
      {
        question: 'Can pediatric visits include preventive care?',
        answer:
          'Yes. Visits may include development questions, vaccine review, growth tracking, and general health guidance.'
      },
      {
        question: 'Should I bring vaccine records?',
        answer:
          'Yes. Vaccine records and previous visit notes help the provider understand your child’s care history.'
      },
      {
        question: 'Can parents raise more than one concern?',
        answer:
          'Yes. Bring a short list of concerns so the provider can prioritize the most important items during the visit.'
      }
    ]
  },
  {
    title: "Women's Health Care",
    slug: 'womens-health-care',
    category: serviceCategories.womensHealth,
    image: '/images/services/womens-health-group-hero.jpg',
    summary:
      "Wellness visits, prenatal support, reproductive health, and menopause care across life stages.",
    details:
      'Supportive visits for preventive care, reproductive health questions, pregnancy-related needs, and changing symptoms.',
    bestFor: ['Menopausal support & treatment', 'PAP smears', 'IUD consultations and referrals'],
    whatToBring: ['Medication list', 'Recent test results when available', 'Cycle, symptom, or pregnancy notes'],
    visitFlow: ['Health history and concern review', 'Provider assessment', 'Screening, testing, or follow-up plan'],
    faq: [
      {
        question: 'Can I discuss multiple concerns?',
        answer:
          'Yes. Bring a short list so the provider can prioritize your concerns and identify the right next steps.'
      },
      {
        question: 'Are sensitive concerns handled privately?',
        answer:
          'Yes. The visit is designed to support clear, respectful conversations about personal health concerns.'
      },
      {
        question: 'What details should I track before my visit?',
        answer:
          'It can help to note symptom timing, cycle dates, medication changes, pregnancy details, or questions you want answered.'
      },
      {
        question: 'Can this visit include screening or testing?',
        answer:
          'Depending on your concern and health history, the provider may discuss screening, testing, follow-up, or referral options.'
      }
    ]
  },
  {
    title: 'Newborn & Infant Care',
    slug: 'newborn-infant-care',
    category: serviceCategories.pediatrics,
    image: '/images/services/pediatric-newborn-infant-care.jpg',
    summary: 'Specialist care for newborn health, feeding, early development and infant medical concerns.',
    details: 'Pediatric assessment and guidance for newborns and infants. A clinic referral is required and should be faxed to 403-538-6747.',
    bestFor: ['Newborn health concerns', 'Feeding and early development', 'Infant wellness support'],
    whatToBring: ['Health card', 'Feeding and symptom notes', 'Relevant birth or hospital records'],
    visitFlow: ['Clinic referral', 'Pediatric assessment', 'Care and follow-up plan'],
    faq: [{ question: 'Is a referral required?', answer: 'Yes. Ask your clinic to fax the referral to 403-538-6747.' }]
  },
  {
    title: 'ADHD Assessment & Management',
    slug: 'adhd-assessment-management',
    category: serviceCategories.pediatrics,
    image: 'https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=1600&q=85',
    summary: 'Assessment and ongoing management support for children and adolescents with possible ADHD.',
    details: 'A pediatric specialist reviews symptoms, development and relevant school or family observations. A clinic referral is required.',
    bestFor: ['Attention concerns', 'Hyperactivity or impulsivity', 'Ongoing ADHD management'],
    whatToBring: ['Health card', 'School reports or assessments', 'Medication and symptom history'],
    visitFlow: ['Clinic referral', 'History and assessment', 'Management and follow-up plan'],
    faq: [{ question: 'Is a referral required?', answer: 'Yes. Ask your clinic to fax the referral to 403-538-6747.' }]
  },
  {
    title: 'Autism Spectrum Assessment & Support',
    slug: 'autism-spectrum-assessment-support',
    category: serviceCategories.pediatrics,
    image: '/images/services/pediatric-autism-support.jpg',
    summary: 'Specialist assessment and practical support for autism spectrum concerns.',
    details: 'Pediatric evaluation and support planning for children with developmental or autism spectrum concerns. A clinic referral is required.',
    bestFor: ['Developmental concerns', 'Autism spectrum assessment', 'Family support and next steps'],
    whatToBring: ['Health card', 'Developmental and school records', 'Previous assessments when available'],
    visitFlow: ['Clinic referral', 'Developmental assessment', 'Support and follow-up plan'],
    faq: [{ question: 'Is a referral required?', answer: 'Yes. Ask your clinic to fax the referral to 403-538-6747.' }]
  },
  {
    title: 'Growth & Development Support',
    slug: 'growth-development-support',
    category: serviceCategories.pediatrics,
    image: 'https://images.unsplash.com/photo-1472162072942-cd5147eb3902?auto=format&fit=crop&w=1600&q=85',
    summary: 'Assessment and support for physical growth, milestones and childhood development.',
    details: 'Specialist review of growth patterns and developmental milestones with clear follow-up guidance. A clinic referral is required.',
    bestFor: ['Growth concerns', 'Developmental milestones', 'Ongoing monitoring and guidance'],
    whatToBring: ['Health card', 'Growth records when available', 'Developmental or school reports'],
    visitFlow: ['Clinic referral', 'Growth and development review', 'Care and monitoring plan'],
    faq: [{ question: 'Is a referral required?', answer: 'Yes. Ask your clinic to fax the referral to 403-538-6747.' }]
  },
  {
    title: 'Acute & Chronic Illness Management',
    slug: 'pediatric-acute-chronic-illness-management',
    category: serviceCategories.pediatrics,
    image: '/images/services/pediatric-chronic-illness-inhaler.jpg',
    summary: 'Specialist management for acute and chronic illness in infants, children and adolescents.',
    details: 'Pediatric assessment and coordinated management for short-term illness and ongoing medical conditions. A clinic referral is required.',
    bestFor: ['Complex acute illness', 'Chronic childhood conditions', 'Coordinated pediatric follow-up'],
    whatToBring: ['Health card', 'Medication list', 'Relevant laboratory, imaging or specialist records'],
    visitFlow: ['Clinic referral', 'Pediatric assessment', 'Treatment and follow-up plan'],
    faq: [{ question: 'Is a referral required?', answer: 'Yes. Ask your clinic to fax the referral to 403-538-6747.' }]
  },
  {
    title: "Driver's Medical",
    slug: 'drivers-medical',
    category: serviceCategories.familyPractice,
    image:
      'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1600&q=85',
    summary:
      'Find a Zomak clinic for a driver’s medical exam. See what to bring and call the clinic to ask about appointments and fees.',
    details:
      'Assessment and documentation support for personal, commercial, or regulatory driver medical requirements.',
    bestFor: ['Commercial driver medicals', 'Licence renewal requirements', 'Employer or regulatory forms'],
    whatToBring: ['Driver medical form', 'Photo ID or driver’s licence', 'Glasses, medication list, and relevant medical records'],
    visitFlow: ['Form and history review', 'Provider assessment', 'Completed documentation or follow-up instructions'],
    faq: [
      {
        question: 'Should I bring my driver medical form?',
        answer:
          'Yes. Bring the required form and any instructions from the licensing body, employer, or regulator.'
      },
      {
        question: 'What if follow-up is needed?',
        answer:
          'The provider will explain what additional information, testing, or documentation is required before completion.'
      },
      {
        question: 'Should I bring glasses or contacts?',
        answer:
          'Yes. Bring any glasses or contacts you use for driving, along with your medication list and relevant health records.'
      },
      {
        question: 'Can the form be completed the same day?',
        answer:
          'Some forms can be completed during the visit, while others may require additional information or follow-up.'
      }
    ]
  },
  {
    title: 'Family Practice & Walk-in Care',
    slug: 'family-practice-walk-in-care',
    category: serviceCategories.familyPractice,
    image: 'https://images.unsplash.com/photo-1581056771107-24ca5f033842?auto=format&fit=crop&w=1600&q=85',
    summary: 'Comprehensive primary and walk-in care for patients and families.',
    details: 'Accessible care for preventive health, common illnesses, chronic conditions and everyday medical needs.',
    bestFor: ['Preventive health & screening', 'Diagnosis and treatment of common illnesses', 'Management of chronic conditions', 'Children’s routine health visits', 'Mental health assessment, treatment and support', 'Minor skin procedures', 'Medication review and management', 'Driver’s Medicals'],
    whatToBring: ['Health card or ID', 'Medication list', 'Relevant records or forms'],
    visitFlow: ['Check in', 'Provider assessment', 'Treatment, prescription or follow-up plan'],
    faq: [{ question: 'Are walk-ins accepted?', answer: 'Yes, subject to daily capacity and provider availability. Call your preferred clinic before travelling.' }]
  },
  {
    title: 'Internal Medicine Specialist Care',
    slug: 'internal-medicine-specialist-care',
    category: serviceCategories.internalMedicine,
    image: '/images/services/internal-medicine-hero-v2.jpg',
    summary: 'Specialist assessment and coordinated care for complex adult medical conditions. A clinic referral is required.',
    details: 'Referring clinics can fax referrals to 403-538-6747.',
    bestFor: ['Comprehensive care of chronic medical conditions', 'Cardiovascular risk assessment and risk reduction / stroke prevention clinics', 'Chronic kidney disease, proteinuria or hematuria', 'Cognitive impairment or suspected dementia', 'Bone health and osteoporosis', 'Coordinating care for multiple comorbidities', 'Hypermobility assessment', 'Medically unexplained symptoms', 'Unexplained myalgias and arthralgias, fibromyalgia', 'Abnormal liver enzymes', 'Genital dermatology', 'Hepatitis B or Hepatitis C management'],
    whatToBring: ['Health card or ID', 'Medication list', 'Relevant test results and specialist records'],
    visitFlow: ['Clinic referral by fax', 'Specialist consultation', 'Care plan and follow-up'],
    faq: [{ question: 'How do I access Internal Medicine?', answer: 'Your clinic must send a referral by fax to 403-538-6747.' }]
  },
  {
    title: 'P-Shot (Priapus Shot)',
    slug: 'p-shot-priapus-shot',
    category: serviceCategories.mensHealth,
    image: '/images/services/mens-health-p-shot-prp.jpg',
    summary:
      'An in-office, non-surgical PRP procedure intended to support erectile function and sexual performance.',
    details:
      'The P-Shot, or Priapus Shot, uses platelet-rich plasma prepared from your own blood. The PRP is injected into the penis during an in-office, non-surgical procedure intended to help improve erectile function and sexual performance. A provider consultation determines whether treatment is appropriate.',
    bestFor: ['Erectile function concerns', 'Patients exploring autologous PRP options', 'Provider-guided sexual health support'],
    whatToBring: ['Photo ID', 'Medication list', 'Relevant health history or prior treatment notes'],
    visitFlow: ['Private consultation', 'Provider assessment and treatment planning', 'Procedure instructions and follow-up guidance'],
    faq: [
      {
        question: 'Is a consultation required?',
        answer:
          'Yes. A provider consultation helps confirm whether this treatment is appropriate for your needs and health history.'
      },
      {
        question: 'What is PRP?',
        answer:
          'PRP stands for platelet-rich plasma, which is prepared from a patient sample and used in regenerative treatment settings.'
      },
      {
        question: 'Will I receive aftercare instructions?',
        answer:
          'Yes. The clinic team will explain preparation, aftercare, and any follow-up recommendations.'
      },
      {
        question: 'Is this available at all Zomak locations?',
        answer:
          'No. This service is listed for Zomak Revitalize Medical Clinic.'
      }
    ]
  },
  {
    title: 'Bocox',
    slug: 'bocox',
    category: serviceCategories.mensHealth,
    image: '/images/services/mens-health-bocox-treatment.jpg',
    summary:
      'A provider-assessed botulinum toxin injection option for erectile dysfunction.',
    details:
      'Bocox is a provider-guided, off-label injectable option being studied for erectile dysfunction. A consultation is required to review the evolving evidence, risks, alternatives, and whether treatment may be appropriate.',
    bestFor: ['Erectile dysfunction concerns', 'Provider-guided injectable treatment options', 'Private treatment consultation'],
    whatToBring: ['Photo ID', 'Medication list', 'Relevant medical history and prior erectile dysfunction treatments'],
    visitFlow: ['Private consultation', 'Treatment suitability and risk review', 'Personalized plan and follow-up guidance'],
    faq: [
      {
        question: 'What is Bocox?',
        answer:
          'Bocox is the informal name for botulinum toxin injections being studied as an option for erectile dysfunction.'
      },
      {
        question: 'Is Bocox appropriate for everyone?',
        answer:
          'No. A qualified provider must review your symptoms, health history, medications, prior treatments, and potential risks.'
      },
      {
        question: 'Is the evidence established?',
        answer:
          'Research is still evolving. Your provider will discuss the available evidence and established alternatives before recommending care.'
      },
      {
        question: 'Where is this service available?',
        answer:
          'Bocox is listed as a Zomak Revitalize Medical Clinic service.'
      }
    ]
  },
  {
    title: 'Shockwave for Erectile Dysfunction',
    slug: 'shockwave-for-erectile-dysfunction',
    category: serviceCategories.mensHealth,
    image:
      'https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?auto=format&fit=crop&w=1600&q=85',
    summary:
      'A non-invasive treatment option for patients exploring support for erectile dysfunction.',
    details:
      'Shockwave therapy is offered as a provider-guided option intended to support blood flow and intimate wellness planning.',
    bestFor: ['Erectile dysfunction concerns', 'Non-invasive treatment planning', 'Private provider consultation'],
    whatToBring: ['Photo ID', 'Medication list', 'Relevant medical history and prior treatment details'],
    visitFlow: ['Private intake', 'Provider assessment', 'Treatment plan and follow-up recommendations'],
    faq: [
      {
        question: 'Is shockwave therapy non-invasive?',
        answer:
          'Yes. The clinic can explain the treatment process and whether it is appropriate after assessment.'
      },
      {
        question: 'How many visits are needed?',
        answer:
          'The number of visits depends on the treatment plan discussed with the provider.'
      },
      {
        question: 'Can I discuss medication history?',
        answer:
          'Yes. Bring a medication list and any prior treatment history so the provider has full context.'
      },
      {
        question: 'Is this service private?',
        answer:
          'Yes. Intimate wellness services are handled with privacy and discretion.'
      }
    ]
  },
  {
    title: 'Trimix',
    slug: 'trimix',
    category: serviceCategories.mensHealth,
    image:
      'https://images.unsplash.com/photo-1585435557343-3b092031a831?auto=format&fit=crop&w=1600&q=85',
    summary:
      'A personalized erectile dysfunction treatment option reviewed and guided by a provider.',
    details:
      'Trimix therapy is tailored to the patient and requires clinical review, education, and follow-up planning.',
    bestFor: ['Personalized ED treatment planning', 'Patients needing provider guidance', 'Follow-up based intimate wellness care'],
    whatToBring: ['Photo ID', 'Medication list', 'Relevant medical and treatment history'],
    visitFlow: ['Clinical consultation', 'Treatment suitability review', 'Instructions and follow-up plan'],
    faq: [
      {
        question: 'Is Trimix personalized?',
        answer:
          'Yes. A provider reviews patient needs and determines whether this option is appropriate.'
      },
      {
        question: 'Will instructions be provided?',
        answer:
          'Yes. Patients receive treatment instructions and follow-up guidance from the clinic team.'
      },
      {
        question: 'Do I need to disclose medications?',
        answer:
          'Yes. Medication and health history are important for provider review.'
      },
      {
        question: 'Where can I book Trimix?',
        answer:
          'Trimix is listed as a Zomak Revitalize Medical Clinic service.'
      }
    ]
  },
  {
    title: 'O-Shot (Orgasm Shot)',
    slug: 'o-shot-orgasm-shot',
    category: 'Specialty Wellness',
    image:
      'https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&w=1600&q=85',
    summary:
      'A PRP-based intimate wellness treatment designed to support female sensual wellness and satisfaction.',
    details:
      'The O-Shot uses platelet-rich plasma in a provider-guided care setting for patients seeking intimate wellness support.',
    bestFor: ['Female intimate wellness', 'Patients exploring PRP treatment', 'Private consultation and support'],
    whatToBring: ['Photo ID', 'Medication list', 'Relevant health or treatment history'],
    visitFlow: ['Private consultation', 'Provider assessment', 'Treatment and aftercare guidance'],
    faq: [
      {
        question: 'Is the consultation private?',
        answer:
          'Yes. The clinic handles intimate wellness concerns privately and respectfully.'
      },
      {
        question: 'What does PRP mean?',
        answer:
          'PRP means platelet-rich plasma, prepared from a patient sample for use in regenerative treatment settings.'
      },
      {
        question: 'Can I ask sensitive questions?',
        answer:
          'Yes. Patients are encouraged to ask questions before deciding whether to proceed.'
      },
      {
        question: 'Is this service at every clinic?',
        answer:
          'No. This service is listed for Zomak Revitalize Medical Clinic.'
      }
    ]
  },
  {
    title: 'PRP Treatment for Hair and Facials',
    slug: 'prp-hair-treatment-restoration',
    category: serviceCategories.aesthetics,
    image: '/images/aesthetics-prp-treatment.jpg',
    summary:
      'PRP treatments for patients seeking support with hair restoration or facial rejuvenation.',
    details:
      'PRP uses platelet-rich plasma in a clinical setting to support personalized hair restoration and facial rejuvenation plans.',
    bestFor: ['Hair restoration consultation', 'Thinning hair concerns', 'Facial rejuvenation'],
    whatToBring: ['Photo ID', 'Medication list', 'Hair loss history or previous treatment details'],
    visitFlow: ['Hair and health history review', 'Provider assessment', 'Treatment plan and follow-up schedule'],
    faq: [
      {
        question: 'Is PRP hair treatment right for everyone?',
        answer:
          'Suitability depends on health history and hair concerns. A consultation helps determine next steps.'
      },
      {
        question: 'How many sessions are needed?',
        answer:
          'The provider will discuss a recommended plan based on your goals and assessment.'
      },
      {
        question: 'Should I bring prior treatment details?',
        answer:
          'Yes. Prior treatments, medications, and timeline details help the provider understand your history.'
      },
      {
        question: 'Where is this offered?',
        answer:
      'PRP Hair Treatment is listed for Zomak Revitalize Medical Clinic.'
      }
    ]
  },
  {
    title: 'Vampire Breast Lift',
    slug: 'vampire-breast-lift',
    category: serviceCategories.aesthetics,
    image: '/images/aesthetics-vampire-breast-lift.jpg',
    summary:
      'A non-surgical PRP aesthetic treatment option focused on natural breast-area rejuvenation.',
    details:
      'The Vampire Breast Lift uses platelet-rich plasma in a non-surgical aesthetic treatment plan reviewed by a provider.',
    bestFor: ['Non-surgical aesthetic consultation', 'PRP rejuvenation options', 'Patients seeking natural-looking refinement'],
    whatToBring: ['Photo ID', 'Medication and allergy list', 'Relevant aesthetic or medical history'],
    visitFlow: ['Aesthetic consultation', 'Provider assessment', 'Treatment and aftercare guidance'],
    faq: [
      {
        question: 'Is this a surgical procedure?',
        answer:
          'No. This is listed as a non-surgical PRP aesthetic service.'
      },
      {
        question: 'Will results vary?',
        answer:
          'Yes. Results and suitability vary by patient, and the provider will discuss expectations during consultation.'
      },
      {
        question: 'Is aftercare required?',
        answer:
          'The clinic team will explain any aftercare and follow-up instructions before you leave.'
      },
      {
        question: 'Which clinic offers it?',
        answer:
          'The Vampire Breast Lift is listed for Zomak Revitalize Medical Clinic.'
      }
    ]
  },
  {
    title: 'Vampire Wing Lift',
    slug: 'vampire-wing-lift',
    category: serviceCategories.aesthetics,
    image: '/images/aesthetics-vampire-wing-lift.jpg',
    summary:
      'A non-surgical PRP labia rejuvenation treatment focused on appearance and tissue fullness.',
    details:
      'The Vampire Wing Lift uses platelet-rich plasma for non-surgical outer vaginal skin-lip rejuvenation in a private clinical setting.',
    bestFor: ['Labia rejuvenation consultation', 'Non-surgical PRP treatment', 'Private intimate wellness support'],
    whatToBring: ['Photo ID', 'Medication and allergy list', 'Relevant health or treatment history'],
    visitFlow: ['Private consultation', 'Provider review and treatment planning', 'Procedure and aftercare instructions'],
    faq: [
      {
        question: 'Is this a surgical treatment?',
        answer:
          'No. This is listed as a non-surgical PRP labia rejuvenation service.'
      },
      {
        question: 'Will the visit be private?',
        answer:
          'Yes. Intimate wellness visits are handled with discretion and respect.'
      },
      {
        question: 'Can I ask questions before treatment?',
        answer:
          'Yes. The provider can review goals, expectations, and suitability before treatment.'
      },
      {
        question: 'Where is this service available?',
        answer:
          'The Vampire Wing Lift is listed for Zomak Revitalize Medical Clinic.'
      }
    ]
  },
  {
    title: 'Respite Care',
    slug: 'respite-care',
    category: serviceCategories.homeCare,
    image:
      'https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=1600&q=85',
    summary:
      'Flexible respite care that helps family caregivers rest while loved ones continue receiving compassionate support.',
    details:
      'Respite Care provides temporary in-home support so family caregivers can take time to rest, recharge, attend appointments, or manage other responsibilities.',
    bestFor: ['Family caregiver relief', 'Short-term care support', 'Ongoing in-home assistance coverage'],
    whatToBring: ['Care routine notes', 'Medication and mobility details', 'Emergency contact information'],
    visitFlow: ['Care needs review', 'Schedule and support planning', 'Compassionate in-home care visit'],
    faq: [
      {
        question: 'Who is respite care for?',
        answer:
          'Respite care is for families who need temporary support while a regular caregiver takes a break or handles other responsibilities.'
      },
      {
        question: 'Can respite care be flexible?',
        answer:
          'Yes. The care plan can be discussed around the family’s schedule and the client’s support needs.'
      },
      {
        question: 'What information should families share?',
        answer:
          'Share daily routines, mobility needs, medication details, preferences, and emergency contacts.'
      },
      {
        question: 'Where is this service offered?',
        answer:
          'Respite Care is available through the new Zomak Home Care service line.'
      }
    ]
  },
  {
    title: 'Elderly Care',
    slug: 'elderly-care',
    category: serviceCategories.homeCare,
    image: '/images/services/home-care-elderly-care.jpg',
    summary:
      'Tailored senior care focused on independence, dignity, daily activity support, and quality of life.',
    details:
      'Elderly Care supports seniors with practical daily needs while helping them maintain comfort, dignity, routine, and independence at home.',
    bestFor: ['Seniors needing daily support', 'Independence-focused care', 'Families coordinating home care'],
    whatToBring: ['Daily routine notes', 'Medication and mobility details', 'Family contact information'],
    visitFlow: ['Care needs conversation', 'Personalized support plan', 'Ongoing daily activity assistance'],
    faq: [
      {
        question: 'What can elderly care include?',
        answer:
          'Support may include daily activity assistance, companionship, mobility support, routine help, and family coordination.'
      },
      {
        question: 'Is the plan personalized?',
        answer:
          'Yes. Care should be discussed around the client’s routines, preferences, abilities, and family goals.'
      },
      {
        question: 'Can families be involved?',
        answer:
          'Yes. Family input helps create a care plan that reflects the client’s needs and preferences.'
      },
      {
        question: 'Where is this service offered?',
        answer:
          'Elderly Care is available through the new Zomak Home Care service line.'
      }
    ]
  },
  {
    title: 'Client Directed Homecare Invoicing Program',
    slug: 'client-directed-homecare-invoicing-program',
    category: serviceCategories.homeCare,
    image: '/images/services/home-care-client-directed-invoicing.jpg',
    summary:
      'Approved-provider support for Alberta Health Services’ Client-Directed Home Care Invoicing program.',
    details:
      'The new Zomak Home Care service line is recognized as an approved provider under Alberta Health Services’ Client-Directed Home Care Invoicing program.',
    bestFor: ['AHS CDHCI program clients', 'Client-directed home care support', 'Families coordinating approved provider services'],
    whatToBring: ['Program approval details', 'Client care requirements', 'Contact and invoicing information'],
    visitFlow: ['Program eligibility review', 'Care and invoicing coordination', 'Approved provider support'],
    faq: [
      {
        question: 'What is CDHCI?',
        answer:
          'CDHCI refers to Alberta Health Services’ Client-Directed Home Care Invoicing program.'
      },
      {
        question: 'Is Zomak Home Care an approved provider?',
        answer:
          'Yes. Zomak Home Care is described as an approved provider under the AHS CDHCI program.'
      },
      {
        question: 'What should clients prepare?',
        answer:
          'Bring program approval details, care requirements, contact information, and any invoicing instructions.'
      },
      {
        question: 'Where is this service offered?',
        answer:
          'This program support is available through the new Zomak Home Care service line.'
      }
    ]
  },
  {
    title: 'Personal Care',
    slug: 'personal-care',
    category: serviceCategories.homeCare,
    image: '/images/services/home-care-personal-care.jpg',
    summary:
      'Dignified support with personal hygiene and mobility to improve comfort, safety, and well-being.',
    details:
      'Personal Care provides respectful in-home assistance with hygiene, mobility, comfort, and daily routines based on the client’s needs.',
    bestFor: ['Personal hygiene support', 'Mobility assistance', 'Daily comfort and routine support'],
    whatToBring: ['Care preferences', 'Mobility and transfer notes', 'Medication or safety considerations'],
    visitFlow: ['Personal care needs review', 'Routine and safety planning', 'Respectful in-home support'],
    faq: [
      {
        question: 'What does personal care include?',
        answer:
          'Personal care may include hygiene support, mobility assistance, routine help, and comfort-focused daily support.'
      },
      {
        question: 'Is care provided respectfully?',
        answer:
          'Yes. The service is focused on dignity, comfort, privacy, and respectful support.'
      },
      {
        question: 'Can preferences be included?',
        answer:
          'Yes. Client preferences, routines, mobility needs, and safety considerations should be discussed during planning.'
      },
      {
        question: 'Where is this service offered?',
        answer:
          'Personal Care is available through the new Zomak Home Care service line.'
      }
    ]
  },
  {
    title: 'Botox', slug: 'botox', category: serviceCategories.aesthetics,
    image: '/images/aesthetics-botox-treatment.jpg',
    summary: 'Personalized cosmetic Botox consultations and treatment by a qualified provider.',
    details: 'A provider reviews your goals, medical history and treatment areas before creating an individualized plan.',
    bestFor: ['Expression lines', 'Forehead and eye-area concerns', 'Personalized aesthetic goals'],
    whatToBring: ['Photo ID', 'Medication list', 'Questions and treatment goals'],
    visitFlow: ['Consultation', 'Treatment planning', 'Procedure and aftercare'],
    faq: [{ question: 'Is a consultation required?', answer: 'Yes. Your provider will assess suitability, expected results and aftercare before treatment.' }]
  },
  {
    title: 'Fillers', slug: 'fillers', category: serviceCategories.aesthetics,
    image: '/images/aesthetics-fillers.jpg',
    summary: 'Dermal filler treatments planned around your features and aesthetic goals.',
    details: 'A personalized consultation covers treatment areas, product options, expectations and aftercare.',
    bestFor: ['Facial volume', 'Contour and balance', 'Personalized aesthetic goals'],
    whatToBring: ['Photo ID', 'Medication list', 'Questions and treatment goals'],
    visitFlow: ['Consultation', 'Treatment planning', 'Procedure and aftercare'],
    faq: [{ question: 'How is treatment selected?', answer: 'Your provider recommends an approach after reviewing your anatomy, goals and medical history.' }]
  },
  {
    title: 'Testosterone Replacement', slug: 'testosterone-replacement', category: serviceCategories.mensHealth,
    image: 'https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?auto=format&fit=crop&w=1600&q=85',
    summary: 'Assessment and provider-guided treatment for patients with symptoms of low testosterone.',
    details: 'Complete the confidential screening questionnaire before your consultation. Testing and treatment are determined by a qualified provider.',
    bestFor: ['Low-energy concerns', 'Changes in strength or mood', 'Clinically assessed low testosterone'],
    whatToBring: ['Photo ID', 'Medication list', 'Relevant laboratory results'],
    visitFlow: ['Screening questionnaire', 'Clinical assessment and testing', 'Personalized treatment and monitoring'],
    faq: [{ question: 'Does the questionnaire confirm eligibility?', answer: 'No. It supports your consultation; a provider must assess you and determine whether treatment is appropriate.' }]
  },
  {
    title: 'Panel Physician Appointments', slug: 'panel-physician-appointments', category: 'Centre St Services',
    image: 'https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=1600&q=85',
    summary: 'Panel physician appointments are offered exclusively at Zomak Medical Clinic - Centre St.',
    details: 'Bring the documents and identification issued for your immigration medical examination. Required laboratory testing and X-rays are completed at partner facilities approximately ten minutes away. Contact the Centre St clinic before your visit to confirm the current appointment requirements.',
    bestFor: ['Immigration medical examinations', 'Panel physician documentation', 'Patients directed to complete an immigration medical'],
    whatToBring: ['Valid government-issued identification or passport', 'Immigration medical form or IME/UMI number, if issued', 'Eyeglasses or contact lenses', 'Medication list and relevant medical records'],
    visitFlow: ['Confirm requirements with Centre St', 'Document review and examination', 'Partner-facility testing and submission instructions'],
    faq: [{ question: 'Where are panel physician appointments offered?', answer: 'Only at Zomak Medical Clinic - Centre St. Call the clinic at 403-906-0210 (alternate line 587-586-6999), email immigrationmedicals@csnmc.ca or use the Centre Street IRCC booking portal.' }]
  }
]

export type Location = (typeof locations)[number]
export type Service = (typeof services)[number]

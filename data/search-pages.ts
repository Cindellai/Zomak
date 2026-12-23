import { centreStreetIrccBookingInstructions, centreStreetIrccBookingUrl, centreStreetIrccStatusTiming } from './visa-medicals'

export type SearchLandingPageConfig = {
  slug: string
  title: string
  description: string
  eyebrow: string
  h1: string
  introduction: string
  locationSlugs: string[]
  locationHeading: string
  locationIntroduction: string
  primaryAction: { label: string; href: string }
  secondaryAction?: { label: string; href: string }
  acceptingDoctorLocations?: string[]
  details: Array<{ heading: string; body: string; href?: string; linkLabel?: string }>
  faqs: Array<{ question: string; answer: string }>
}

export const searchLandingPages: SearchLandingPageConfig[] = [
  {
    slug: 'walk-in-clinic-calgary',
    title: 'Walk-In Clinics in Calgary | Hours and Availability | Zomak',
    description:
      'Walk-in and same-day care at four Zomak clinics in Calgary, with family doctors, clinic hours, phone numbers and directions in one place.',
    eyebrow: 'Walk-in care in Calgary',
    h1: 'Walk-In Clinics in Calgary',
    introduction:
      'Zomak’s four Calgary clinics offer walk-in visits, same-day care and family medicine across the city, from Lewisburg in the northeast to Fairview in the southeast.',
    locationSlugs: [
      'centre-street-north-medical-clinic',
      'lewisburg',
      'northmount',
      'fairview'
    ],
    locationHeading: 'Choose a Calgary walk-in clinic',
    locationIntroduction:
      'Choose the clinic closest to you to see its hours, doctors and services.',
    primaryAction: { label: 'Choose a Calgary clinic', href: '#calgary-clinics' },
    secondaryAction: { label: 'View all locations', href: '/locations' },
    details: [
      {
        heading: 'Care when you need it',
        body: 'Walk-in visits cover everyday health concerns, from colds and infections to minor injuries and prescription questions, without waiting for a booked appointment.'
      },
      {
        heading: 'Bring the essentials',
        body: 'Bring your Alberta health card or other coverage information, photo identification and an up-to-date medication list when relevant.'
      },
      {
        heading: 'Specialists require referrals',
        body: 'Pediatric and internal medicine consultations are referral only and are not offered as walk-in appointments.'
      }
    ],
    faqs: [
      {
        question: 'Which Zomak clinics offer walk-in care in Calgary?',
        answer:
          'Lewisburg and Northmount welcome walk-ins. At Centre Street and Fairview, phone the clinic and the team will arrange a same-day or next available visit.'
      },
      {
        question: 'Can I become a regular patient after a walk-in visit?',
        answer:
          'Yes. Several Zomak family doctors in Calgary are accepting new patients. Ask the clinic team at your visit, or request an appointment online.'
      },
      {
        question: 'Are pediatric and internal medicine visits available as walk-ins?',
        answer:
          'No. Pediatric care with Dr. Chika Olijo and internal medicine with Dr. Izuchukwu Ezeh require referrals.'
      }
    ]
  },
  {
    slug: 'family-doctors-accepting-new-patients-calgary',
    title: 'Family Doctors Accepting New Patients in Calgary | Zomak',
    description:
      'Find Zomak family doctors accepting new patients in Calgary. Review current physicians and contact the appropriate clinic to confirm registration.',
    eyebrow: 'Family medicine in Calgary',
    h1: 'Family Doctors Accepting New Patients in Calgary',
    introduction:
      'Looking for a regular family doctor? See which Zomak doctors in Calgary are listed as accepting new patients, then call their clinic to ask how to register.',
    locationSlugs: [
      'centre-street-north-medical-clinic',
      'lewisburg',
      'northmount',
      'fairview'
    ],
    locationHeading: 'Calgary clinics with family doctors',
    locationIntroduction:
      'Choose a clinic to review its physicians, contact details, hours and registration options.',
    primaryAction: { label: 'See doctors accepting patients', href: '#accepting-family-doctors' },
    secondaryAction: { label: 'Filter by clinic', href: '/doctors?filter=accepting-new-patients#provider-directory' },
    acceptingDoctorLocations: [
      'Zomak Centre Street',
      'Zomak Lewisburg',
      'Zomak Northmount',
      'Zomak Fairview'
    ],
    details: [
      {
        heading: 'Confirm registration',
        body: 'Acceptance status can change. Contact the listed clinic to confirm registration and the next available appointment.'
      },
      {
        heading: 'Choose the right location',
        body: 'Physicians are shown with their clinic so patients can select a practical location before contacting the team.'
      },
      {
        heading: 'Review the physician profile',
        body: 'Each name links to the physician’s full profile, including supplied credentials, clinical role and current patient status.'
      }
    ],
    faqs: [
      {
        question: 'How do I register with a Zomak family doctor in Calgary?',
        answer:
          'Choose an accepting physician and contact that physician’s clinic. The clinic will confirm whether registration remains available and explain the next step.'
      },
      {
        question: 'Does accepting new patients guarantee an immediate appointment?',
        answer:
          'No. The status indicates that registration is available, but appointment timing must be confirmed with the clinic.'
      },
      {
        question: 'Where can I find a Zomak family doctor in Cochrane?',
        answer:
          'Use the dedicated Cochrane family-doctor page for current accepting physicians at Zomak Griffin Road.'
      }
    ]
  },
  {
    slug: 'medical-clinic-calgary',
    title: 'Medical Clinics in Calgary | Zomak Medical',
    description:
      'Explore four Zomak medical clinics in Calgary for family medicine, walk-in access and selected referral-based services. Compare locations and contact details.',
    eyebrow: 'Four Calgary locations',
    h1: 'Medical Clinics Across Calgary',
    introduction:
      'Find the Zomak medical clinic that fits your location and care needs. Compare four Calgary clinics for family medicine, walk-in access and selected referral-based services.',
    locationSlugs: [
      'centre-street-north-medical-clinic',
      'lewisburg',
      'northmount',
      'fairview'
    ],
    locationHeading: 'Find a Zomak medical clinic in Calgary',
    locationIntroduction:
      'Open a clinic page for its current physicians, patient status, services, address, hours and direct booking actions.',
    primaryAction: { label: 'Compare Calgary clinics', href: '#calgary-clinics' },
    secondaryAction: { label: 'Include Cochrane', href: '/locations' },
    details: [
      {
        heading: 'Family and walk-in medicine',
        body: 'All four Calgary clinics provide family medicine and walk-in access, subject to current physician and daily capacity.'
      },
      {
        heading: 'Referral-based specialists',
        body: 'Pediatric care and internal medicine are available by referral. Appointment location and timing are confirmed after referral review.'
      },
      {
        heading: 'Immigration medicals',
        body: 'Centre Street is the only current Zomak location for IRCC panel-physician services and international visa medicals.',
        href: '/immigration-medical-exam-calgary',
        linkLabel: 'Review immigration medicals'
      }
    ],
    faqs: [
      {
        question: 'How many Zomak medical clinics are in Calgary?',
        answer:
          'Zomak has four Calgary clinics: Centre Street, Lewisburg, Northmount and Fairview. Griffin Road is located in Cochrane.'
      },
      {
        question: 'Which Calgary clinic offers immigration and visa medicals?',
        answer:
          'Centre Street is the only current Zomak location offering IRCC panel-physician examinations and international visa medicals.'
      },
      {
        question: 'How do I choose a clinic?',
        answer:
          'Compare location, physician roster, services and contact details, then call the selected clinic to confirm registration, walk-in capacity or booking requirements.'
      }
    ]
  },
  {
    slug: 'immigration-medical-exam-calgary',
    title: 'IRCC Immigration Medical Exam Calgary | Zomak Medical',
    description:
      'Book an IRCC immigration medical exam in Calgary at Zomak Centre Street. Review required documents, offsite partner testing and clinic contact details.',
    eyebrow: 'Canadian immigration medical exams',
    h1: 'IRCC Medical Exams in Calgary',
    introduction:
      'Zomak Centre Street is the only current Zomak location for official Canadian IRCC Immigration Medical Examinations. These examinations are separate from medical requirements imposed by other countries. Review the requirements below before using the Centre Street booking portal.',
    locationSlugs: ['centre-street-north-medical-clinic'],
    locationHeading: 'Book your exam at Zomak Centre Street',
    locationIntroduction: centreStreetIrccBookingInstructions,
    primaryAction: { label: 'Book an IRCC medical', href: centreStreetIrccBookingUrl },
    secondaryAction: { label: 'IRCC panel-physician information', href: '/ircc-panel-physician-calgary' },
    details: [
      {
        heading: 'Bring these documents',
        body: 'Bring valid government-issued photo identification or a passport, IRCC correspondence and any IME, UMI or UCI number, current prescription medications, relevant medical reports, and vision aids if worn.'
      },
      {
        heading: 'Plan for testing and fees',
        body: 'The clinic examination fee applies. Laboratory or X-ray services, repeat testing, follow-up review, or late cancellation may involve additional fees. Required laboratory testing and X-rays are completed at partner facilities approximately ten minutes away.'
      },
      {
        heading: 'After your medical exam',
        body: `Complete any required partner-facility testing within the timeframe Centre Street provides. The clinic reviews your results, submits them through eMedical and contacts you if you need follow-up. ${centreStreetIrccStatusTiming}`,
        href: '/visa-medical-calgary',
        linkLabel: 'Review international visa medicals'
      }
    ],
    faqs: [
      {
        question: 'Where can I complete an IRCC immigration medical exam with Zomak?',
        answer:
          'Zomak Centre Street is the only current Zomak location for IRCC panel-physician examinations.'
      },
      {
        question: 'Where are the laboratory tests and X-rays completed?',
        answer:
          'Required laboratory testing and X-rays are completed at partner facilities approximately ten minutes away.'
      },
      {
        question: 'Is an IRCC medical the same as an international visa medical?',
        answer:
          'No. Canadian immigration medical exams follow IRCC requirements. International visa medicals follow the requirements of the destination country.'
      },
      {
        question: 'Where can I find the current Centre Street fees and detailed instructions?',
        answer:
          'Use the linked Centre Street IRCC panel-physician page for current fees, preparation, partner-testing and post-examination instructions, or call the dedicated immigration line before booking.'
      }
    ]
  },
  {
    slug: 'walk-in-clinic-cochrane',
    title: 'Walk-In Clinic Cochrane and Same-Day Doctor | Zomak',
    description:
      'Walk-in care, same-day visits and family doctors in Cochrane at Zomak Griffin Road, with clinic hours, directions and the clinic phone number.',
    eyebrow: 'Walk-in care in Cochrane',
    h1: 'Walk-In Clinic in Cochrane',
    introduction:
      'Zomak Griffin Road brings walk-in care, family medicine and medical aesthetics to Cochrane, with a family doctor accepting new patients.',
    locationSlugs: ['griffin-road-medical-clinic'],
    locationHeading: 'Visit Zomak Griffin Road',
    locationIntroduction:
      'Review the clinic address, direct phone number, confirmed hours, physician roster and directions.',
    primaryAction: { label: 'Call Griffin Road', href: 'tel:4035136040' },
    secondaryAction: { label: 'View Griffin Road clinic', href: '/locations/griffin-road-medical-clinic' },
    details: [
      {
        heading: 'Same-day care in Cochrane',
        body: 'See a doctor the same day for everyday health concerns, from colds and infections to minor injuries and prescription questions.'
      },
      {
        heading: 'Family medicine',
        body: 'Dr. Abimbola Uwaoluetan is accepting new patients and walk-ins at Griffin Road.'
      },
      {
        heading: 'Referral-only internal medicine',
        body: 'Internal medicine consultations with Dr. Izuchukwu Ezeh require a referral. Location and timing are confirmed after review.'
      }
    ],
    faqs: [
      {
        question: 'Does Zomak offer walk-in care in Cochrane?',
        answer:
          'Yes. Zomak Griffin Road welcomes walk-ins for everyday and same-day medical concerns.'
      },
      {
        question: 'Can I register as a regular patient at Griffin Road?',
        answer:
          'Yes. Dr. Abimbola Uwaoluetan is accepting new patients. Call Griffin Road at 403-513-6040 or request an appointment online.'
      },
      {
        question: 'Is internal medicine available as a walk-in service in Cochrane?',
        answer:
          'No. Internal medicine consultations with Dr. Izuchukwu Ezeh are available by referral only.'
      }
    ]
  },
  {
    slug: 'family-doctors-accepting-new-patients-cochrane',
    title: 'Family Doctors Accepting New Patients in Cochrane | Zomak',
    description:
      'Find a Zomak family doctor accepting new patients in Cochrane. Review the current physician and contact Griffin Road to confirm registration.',
    eyebrow: 'Family medicine in Cochrane',
    h1: 'Family Doctors Accepting New Patients in Cochrane',
    introduction:
      'Looking for a family doctor in Cochrane? See who is listed as accepting new patients at Zomak Griffin Road, then call the clinic to ask how to register.',
    locationSlugs: ['griffin-road-medical-clinic'],
    locationHeading: 'Register through Zomak Griffin Road',
    locationIntroduction:
      'The clinic can confirm whether registration remains available and explain the next step.',
    primaryAction: { label: 'See doctors accepting patients', href: '#accepting-family-doctors' },
    secondaryAction: { label: 'Call Griffin Road', href: 'tel:4035136040' },
    acceptingDoctorLocations: ['Zomak Griffin Road'],
    details: [
      {
        heading: 'Current accepting physician',
        body: 'Dr. Abimbola Uwaoluetan is currently listed as accepting new patients and walk-ins at Griffin Road.'
      },
      {
        heading: 'Confirm directly with the clinic',
        body: 'Patient status and appointment availability can change. Call Griffin Road before completing registration.'
      },
      {
        heading: 'Other Griffin Road physicians',
        body: 'Dr. Rose Kalu, Dr. Ijeoma Ofoto and Dr. Anderimam Waquong accept patients on a case-by-case basis and are not presented here as currently accepting new registrations.'
      }
    ],
    faqs: [
      {
        question: 'Which Zomak family doctor is accepting new patients in Cochrane?',
        answer:
          'Dr. Abimbola Uwaoluetan is currently listed as accepting new patients and walk-ins at Zomak Griffin Road.'
      },
      {
        question: 'How do I confirm registration?',
        answer:
          'Call Zomak Griffin Road at 403-513-6040. The clinic will confirm current registration and appointment availability.'
      },
      {
        question: 'Are all Griffin Road physicians accepting new patients?',
        answer:
          'No. Dr. Rose Kalu, Dr. Ijeoma Ofoto and Dr. Anderimam Waquong accept patients on a case-by-case basis.'
      }
    ]
  }
]

export function getSearchLandingPage(slug: string) {
  return searchLandingPages.find((page) => page.slug === slug)
}

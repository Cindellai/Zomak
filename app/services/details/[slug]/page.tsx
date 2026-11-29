import Image from 'next/image'
import Link from 'next/link'
import { Check, ClipboardList, ExternalLink, FileText, Glasses, Info, MapPin, Phone, Pill, ShieldCheck, Stethoscope } from 'lucide-react'
import { notFound } from 'next/navigation'
import { locations, services } from '@/data/site'
import {
  centreStreetImmigrationPhone,
  centreStreetImmigrationPhoneHref,
  centreStreetIrccBookingInstructions,
  centreStreetIrccBookingUrl,
  centreStreetIrccDetailsUrl,
  centreStreetIrccStatusTiming,
  offsiteTestingNotice
} from '@/data/visa-medicals'
import { TestosteroneQuestionnaire } from '@/components/forms/TestosteroneQuestionnaire'
import { ServiceLocationsCarousel } from '@/components/sections/ServiceLocationsCarousel'
import { ImmigrationCancellationPolicy } from '@/components/sections/ImmigrationCancellationPolicy'
import { Reveal } from '@/components/ui/Reveal'
import { pageMetadata } from '@/lib/seo'

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const service = services.find((item) => item.slug === slug)

  if (!service) return {}

  if (slug === 'panel-physician-appointments') {
    return {
      ...pageMetadata({ pathname: '/ircc-panel-physician-calgary', title: 'IRCC Panel Physician Calgary | Zomak Medical', description: 'Review IRCC panel-physician examinations in Calgary and contact Zomak Centre Street, the only current Zomak location for Canadian immigration medical exams.' }),
      robots: { index: false, follow: true },
    }
  }

  if (slug === 'visa-medical-experts') {
    return {
      ...pageMetadata({ pathname: '/visa-medical-calgary', title: 'Visa Medical Calgary | Zomak Medical', description: 'Review international visa medical requirements and contact Zomak Centre Street in Calgary.' }),
      robots: { index: false, follow: true },
    }
  }

  return pageMetadata({ pathname: `/services/details/${service.slug}`, title: `${service.title} | Zomak Medical`, description: service.summary, image: service.image })
}

export default async function ServiceDetailPage({
  params,
  searchParams
}: {
  params: Promise<{ slug: string }>
  searchParams: Promise<{ focus?: string }>
}) {
  const { slug } = await params
  const { focus } = await searchParams
  const service = services.find((item) => item.slug === slug)
  if (!service) notFound()
  if (slug === 'panel-physician-appointments') return <PanelPhysicianPage />
  const displayTitle = focus || service.title
  const subService = focus ? subServiceContent[focus] : undefined
  const benefits = focus ? subService?.benefits : serviceBenefits[service.slug]
  const displayHighlights = benefits ?? (focus ? getFocusedServiceHighlights(focus) : service.bestFor)
  const displayImage = getServiceCardImage(service.category, displayTitle, service.image)

  const availableLocations = getServiceLocations(service)
  // Sub-service, pediatric, and home care pages reuse their hero photo so each page's picture matches its topic.
  const aboutPhoto: NonNullable<ServiceAbout['photo']> = focus || service.category === 'Pediatric Care' || service.category === 'Zomak Home Care'
    ? { src: displayImage, alt: '', caption: '' }
    : serviceAbout[service.slug]?.photo || getAboutPhoto(service, availableLocations, displayTitle, displayImage)
  const about = (focus ? subService : serviceAbout[service.slug]) || defaultAbout
  const heroLayout = !focus ? serviceHeroLayouts[service.slug] : undefined

  return (
    <div className="bg-white text-ink">
      <header className="relative isolate overflow-hidden bg-ink-dark text-white">
        <img
          src={displayImage}
          alt=""
          className={heroLayout ? 'absolute inset-0 -z-10 h-full w-full object-cover opacity-80 lg:left-auto lg:w-[62%] lg:opacity-100 lg:[mask-image:linear-gradient(to_right,transparent,black_35%)]' : `absolute inset-0 -z-10 h-full w-full object-cover ${darkerHeroes.has(service.slug) ? 'opacity-40' : 'opacity-70'}`}
          style={heroLayout ? { objectPosition: heroLayout.position } : undefined}
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-ink-dark via-ink-dark/70 to-ink-dark/20 lg:bg-gradient-to-r lg:from-ink-dark lg:via-ink-dark/75 lg:to-ink-dark/10" />
        <div className="mx-auto max-w-[1200px] px-6 pb-14 pt-32 sm:px-10 sm:pb-16 lg:px-16 lg:pb-20 lg:pt-40">
          <h1 className="max-w-[20ch] text-balance font-serif text-[40px] leading-[1.06] tracking-tight [text-shadow:0_2px_24px_rgba(18,26,30,0.5)] sm:text-6xl lg:text-[64px]">{displayTitle}</h1>
          {slug === 'drivers-medical' && availableLocations.length > 0 && (
            <>
              <p className="mt-4 max-w-md text-base leading-7 text-white">Bring your driver’s medical form. Call your preferred clinic to ask about the fee and book an exam.</p>
              <Link href="#service-locations" className="mt-5 inline-flex min-h-11 items-center rounded-full bg-white px-5 text-sm font-medium text-ink no-underline hover:bg-mint">
                Find a clinic for your exam
              </Link>
            </>
          )}
        </div>
      </header>

      {/* Split section: two full-width rounded cards with a hairline gap between them. */}
      <section className="bg-white p-2 sm:p-3">
        <div className="grid gap-2 sm:gap-3 lg:grid-cols-2">
          <Reveal className="flex flex-col justify-center rounded-[28px] bg-teal-soft px-6 py-12 sm:px-12 sm:py-14 lg:min-h-[560px] lg:px-14 lg:py-16 xl:px-20">
            <div className="max-w-[600px]">
              <h2 className="font-serif text-[34px] leading-[1.1] tracking-tight sm:text-[42px] lg:text-[46px]">{about.heading}</h2>
              <p className="mt-5 text-[17px] leading-8 text-ink sm:text-lg">{about.intro}</p>
              {about.points && (
                <dl className="mt-8 grid gap-6 border-t border-ink/10 pt-6 sm:grid-cols-2 sm:gap-8">
                  {about.points.map((point) => (
                    <div key={point.title}>
                      <dt className="text-[15px] font-medium text-ink">{point.title}</dt>
                      <dd className="mt-2 text-[15px] leading-7 text-ink">{point.text}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>
          </Reveal>
          <Reveal delay={120} className="relative min-h-[360px] overflow-hidden rounded-[28px] bg-cloud sm:min-h-[480px]">
            <figure className="absolute inset-0 m-0">
              <Image src={aboutPhoto.src} alt={aboutPhoto.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" style={aboutPhoto.position ? { objectPosition: aboutPhoto.position } : undefined} />
              {aboutPhoto.caption && (
                <figcaption className="absolute bottom-5 left-5 inline-flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-sm text-ink shadow-sm">
                  <MapPin size={14} className="text-teal-text" aria-hidden="true" />
                  {aboutPhoto.caption}
                </figcaption>
              )}
            </figure>
          </Reveal>
        </div>
      </section>

      <section className="bg-white px-6 py-10 sm:px-10 sm:py-12 lg:px-16 lg:py-16">
        <div className="mx-auto max-w-[1200px]">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
            <h2 className="font-serif text-4xl leading-tight sm:text-5xl">Before your visit</h2>
            <p className="max-w-md text-[16px] leading-7 text-ink">Requirements can vary. Your provider will let you know if more information, testing, or follow-up is needed.</p>
          </div>

          <div className="mt-7 grid gap-4 lg:grid-cols-2">
            <Reveal className="rounded-2xl border border-ink/10 bg-cloud p-5 sm:p-6">
              <span className="flex size-10 items-center justify-center rounded-full bg-white text-teal-text">
                <Stethoscope size={20} aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-serif text-2xl">{benefits ? 'Benefits' : 'This service can help with'}</h3>
              <ul className="mt-3 divide-y divide-ink/10">
                {displayHighlights.map((item) => (
                  <li className="flex gap-3 py-3 text-[16px] leading-7 text-ink" key={item}>
                    <Check size={18} className="mt-1 shrink-0 text-teal-text" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={100} className="rounded-2xl border border-ink/10 bg-cloud p-5 sm:p-6">
              <span className="flex size-10 items-center justify-center rounded-full bg-white text-teal-text">
                <ClipboardList size={20} aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-serif text-2xl">Bring to your appointment</h3>
              <ul className="mt-3 divide-y divide-ink/10">
                {service.whatToBring.map((item) => (
                  <li className="flex gap-3 py-3 text-[16px] leading-7 text-ink" key={item}>
                    <Check size={18} className="mt-1 shrink-0 text-teal-text" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <ServiceLocationsCarousel locations={availableLocations} />

      {slug === 'testosterone-replacement' && <TestosteroneQuestionnaire />}
    </div>
  )
}

type ServiceAbout = {
  heading: string
  intro: string
  points?: { title: string; text: string }[]
  photo?: { src: string; alt: string; caption: string; position?: string }
}

const defaultAbout: ServiceAbout = {
  heading: 'A visit built around your questions',
  intro: 'Your visit begins with a conversation about your symptoms, priorities, and health history. The provider will explain appropriate options, answer questions, and help you understand the next step before any treatment or referral is arranged.'
}

// Heroes whose photo sits on the right on desktop (faded into the dark background) so the subject isn't hidden behind the title.
const serviceHeroLayouts: Record<string, { position: string }> = {
  'medical-piercings': { position: 'center 82%' }
}

// "Benefits" list in the Before your visit section. Services without an entry fall back to their bestFor list.
// Treatments with limited evidence list practical benefits of the procedure rather than promised results.
const serviceBenefits: Record<string, string[]> = {
  'medical-piercings': ['Sterile, single-use equipment and jewellery', 'Done by trained clinic staff', 'Placement checked with you before piercing', 'Clear aftercare instructions'],
  'family-practice-walk-in-care': ['Ongoing care from a provider who knows your history', 'Walk-in visits for urgent, non-emergency problems', 'Screening, prescriptions, and referrals in one place', 'Care for the whole family, from children to seniors'],
  'drivers-medical': ['Personal and commercial driver’s medical exams', 'Review of your licensing form', 'Instructions if more information is needed'],
  'womens-health-care': ['Preventive screening to catch problems early', 'A private space to discuss sensitive concerns', 'Contraception and IUD options explained', 'Support for menopause symptoms'],
  'pediatric-care': ['Specialist expertise in children’s health', 'Care from newborns through teens', 'Works alongside your family doctor', 'A clear plan and follow-up for your family'],
  'newborn-infant-care': ['Specialist assessment of newborn concerns', 'Early help with feeding and weight gain', 'Reassurance and guidance for parents', 'Follow-up as your baby grows'],
  'adhd-assessment-management': ['A clear answer on whether ADHD explains the challenges', 'Input from home and school is considered', 'Treatment options beyond medication', 'Ongoing follow-up and adjustments'],
  'autism-spectrum-assessment-support': ['Assessment by a pediatric specialist', 'Better understanding of your child’s strengths and needs', 'Guidance on therapy and school supports', 'Support for the whole family'],
  'growth-development-support': ['Expert review of growth and milestones', 'Early detection of problems that benefit from treatment', 'Reassurance when growth is on track', 'Ongoing monitoring over time'],
  'pediatric-acute-chronic-illness-management': ['Specialist diagnosis for complex or lasting illness', 'A management plan your family can follow', 'Coordination with your family doctor and other specialists', 'Regular follow-up'],
  'internal-medicine-specialist-care': ['Specialist review of complex adult health problems', 'All your conditions looked at together', 'Answers when symptoms or test results are unclear', 'Recommendations shared with your family doctor'],
  'testosterone-replacement': ['Diagnosis based on symptoms and blood tests', 'Treatment only when it’s clinically appropriate', 'Regular monitoring for safety', 'Confidential screening before your visit'],
  'shockwave-for-erectile-dysfunction': ['Non-invasive, with no needles or medication', 'No anaesthetic or downtime', 'Short in-clinic sessions', 'Can be considered alongside other treatments'],
  trimix: ['Often an option when pills haven’t worked', 'Dose tailored to you', 'Training and support from your provider', 'Follow-up to adjust treatment'],
  bocox: ['An option to explore when other treatments haven’t worked', 'Quick in-office injection', 'Evidence and alternatives reviewed with you', 'Private consultation'],
  'p-shot-priapus-shot': ['Uses your own blood, with no synthetic products', 'Non-surgical, done in the office', 'Numbing for comfort', 'One visit with little downtime'],
  'o-shot-orgasm-shot': ['Uses your own blood, with no synthetic products', 'Non-surgical, done in the office', 'Numbing for comfort', 'Private, provider-led consultation'],
  botox: ['Softens expression lines', 'Quick treatment with little downtime', 'Natural-looking results from a personalized plan', 'Performed by a qualified provider'],
  fillers: ['Restores volume and balances contours', 'Results visible right away', 'Plan tailored to your features', 'Performed by a qualified provider'],
  'prp-hair-treatment-restoration': ['Uses your own blood, with no synthetic products', 'Supports hair growth and skin quality', 'Minimally invasive', 'Little downtime'],
  'vampire-breast-lift': ['Non-surgical, with no implants or incisions', 'Uses your own blood', 'Subtle, natural-looking refinement', 'Little downtime'],
  'vampire-wing-lift': ['Non-surgical, with no incisions', 'Uses your own blood', 'Private clinical setting', 'Little downtime'],
  'respite-care': ['Time for family caregivers to rest and recharge', 'Your loved one stays in familiar surroundings', 'Occasional or regular visits', 'Trained, compassionate caregivers'],
  'elderly-care': ['Support to stay independent at home', 'Help with everyday tasks', 'Companionship that eases loneliness', 'Peace of mind for family'],
  'personal-care': ['Dignified help with bathing and dressing', 'Safer movement around the home', 'Comfortable daily routines', 'Support while recovering after a hospital stay'],
  'client-directed-homecare-invoicing-program': ['Choose your own approved home care provider', 'More say in your schedule and caregivers', 'Zomak Home Care is an approved provider', 'Help getting set up']
}

const referralPoint = { title: 'Referral needed', text: 'Your family doctor or walk-in doctor can fax a referral to 403-538-6747. The clinic will contact you once it’s received.' }

/** Copy for sub-service pages (category cards link to /services/details/<service>?focus=<title>). Keys match those titles exactly. */
const subServiceContent: Record<string, ServiceAbout & { benefits: string[] }> = {
  // Internal medicine
  'Comprehensive care of chronic medical conditions': {
    heading: 'Specialist care for long-term conditions',
    intro: 'Chronic conditions such as diabetes, high blood pressure, and thyroid or lung disease need ongoing attention. An internist reviews how your conditions and medications are working together and recommends changes to keep you as well as possible.',
    points: [{ title: 'Common conditions', text: 'Diabetes, high blood pressure, heart failure, COPD, thyroid disorders, and other long-term conditions that are hard to control.' }, referralPoint],
    benefits: ['Specialist review of hard-to-control conditions', 'Medications checked for interactions and side effects', 'A clear plan shared with your family doctor', 'Follow-up to track progress']
  },
  'Cardiovascular risk assessment and risk reduction / stroke prevention clinics': {
    heading: 'Lowering your heart and stroke risk',
    intro: 'A cardiovascular risk assessment looks at the factors that raise your chance of a heart attack or stroke, such as blood pressure, cholesterol, blood sugar, smoking, and family history, and builds a plan to bring that risk down.',
    points: [{ title: 'What’s reviewed', text: 'Your blood pressure, cholesterol and blood sugar results, weight, lifestyle, and family history, with tests ordered if needed.' }, referralPoint],
    benefits: ['A clear picture of your heart and stroke risk', 'Personalized steps to lower it', 'Medication options explained when needed', 'Follow-up to track your numbers']
  },
  'Chronic kidney disease, proteinuria or hematuria': {
    heading: 'Understanding kidney test results',
    intro: 'Changes in kidney function, protein in the urine (proteinuria), or blood in the urine (hematuria) are often found on routine tests and may cause no symptoms. An internist looks for the cause and helps protect your kidneys over time.',
    points: [{ title: 'What to expect', text: 'A review of your blood and urine results, blood pressure, and medications, with further tests or imaging if needed.' }, referralPoint],
    benefits: ['Specialist review of abnormal kidney tests', 'Steps to slow kidney damage', 'Medications adjusted to protect your kidneys', 'Coordination with kidney specialists if needed']
  },
  'Cognitive impairment or suspected dementia': {
    heading: 'When memory is a concern',
    intro: 'Memory changes can have many causes, from medication effects and vitamin or thyroid problems to dementia. An assessment looks at memory and thinking, medical history, and test results to find the cause and plan next steps.',
    points: [{ title: 'Bring someone along', text: 'A family member or friend who knows you well can share changes they’ve noticed and help remember the plan.' }, referralPoint],
    benefits: ['Treatable causes of memory loss looked for', 'A clear explanation of findings', 'Guidance on support and planning ahead', 'Coordination with your family doctor and community services']
  },
  'Bone health and osteoporosis': {
    heading: 'Keeping your bones strong',
    intro: 'Osteoporosis thins the bones and raises the risk of fractures, often without symptoms until a bone breaks. An internist reviews your bone density results and risk factors and recommends ways to protect your bones.',
    points: [{ title: 'Who it’s for', text: 'People with low bone density, a fracture from a minor fall, long-term steroid use, or other risk factors for osteoporosis.' }, referralPoint],
    benefits: ['Your fracture risk assessed', 'Treatment options explained', 'Advice on diet, exercise, and fall prevention', 'Follow-up to monitor bone health']
  },
  'Coordinating care for multiple comorbidities': {
    heading: 'One plan for several conditions',
    intro: 'Living with several health conditions often means many medications, appointments, and specialists. An internist looks at the whole picture to make sure treatments work together and nothing is missed.',
    points: [{ title: 'Bring with you', text: 'All of your medications, including vitamins and supplements, and any recent test results or specialist letters.' }, referralPoint],
    benefits: ['All your conditions reviewed together', 'Fewer medication conflicts', 'Clear priorities for your care', 'One plan shared with your family doctor']
  },
  'Hypermobility assessment': {
    heading: 'Assessing joint hypermobility',
    intro: 'Hypermobility means joints move beyond the usual range. For some people it causes no problems; for others it comes with pain, frequent sprains or dislocations, or fatigue. An assessment helps clarify whether a hypermobility condition is present.',
    points: [{ title: 'What to expect', text: 'A history of your symptoms and an exam of joint flexibility, with discussion of related conditions such as hypermobile Ehlers-Danlos syndrome.' }, referralPoint],
    benefits: ['A clearer explanation of your symptoms', 'Assessment against recognized criteria', 'Advice on managing pain and protecting joints', 'Referral to physiotherapy or other specialists if needed']
  },
  'Medically unexplained symptoms': {
    heading: 'When symptoms don’t have a clear cause',
    intro: 'Some symptoms, such as ongoing fatigue, dizziness, or pain, continue even when tests come back normal. An internist takes a fresh, thorough look at your history and results to rule out missed causes and help you manage symptoms.',
    points: [{ title: 'Bring with you', text: 'A timeline of your symptoms, past test results, and a list of treatments you’ve already tried.' }, referralPoint],
    benefits: ['A thorough second look at your symptoms', 'Unnecessary repeat testing avoided', 'A practical plan to manage symptoms', 'Recommendations shared with your family doctor']
  },
  'Unexplained myalgias and arthralgias, fibromyalgia': {
    heading: 'Assessing muscle and joint pain',
    intro: 'Myalgia means muscle pain and arthralgia means joint pain. When the cause isn’t clear, an internist looks for conditions such as inflammatory arthritis, thyroid problems, or medication effects, and considers fibromyalgia when widespread pain persists.',
    points: [{ title: 'What to expect', text: 'A detailed history and exam, a review of past tests, and blood work if needed.' }, referralPoint],
    benefits: ['Other causes of pain looked for', 'A clear diagnosis where possible', 'Treatment options for pain, sleep, and activity', 'Referral to other specialists if needed']
  },
  'Abnormal liver enzymes': {
    heading: 'Understanding liver test results',
    intro: 'Raised liver enzymes are often found on routine blood work. Causes range from fatty liver and medications to alcohol, hepatitis, and less common conditions. An internist looks for the cause and recommends next steps.',
    points: [{ title: 'What to expect', text: 'A review of your results, medications, and alcohol use, with further blood tests or an ultrasound if needed.' }, referralPoint],
    benefits: ['The cause of abnormal results investigated', 'Advice on protecting your liver', 'Medications reviewed for liver effects', 'Monitoring over time']
  },
  'Genital dermatology': {
    heading: 'Care for genital skin conditions',
    intro: 'Skin conditions in the genital area, such as itching, rashes, or lichen sclerosus, are common but often go untreated because they can feel awkward to discuss. Assessment is private and respectful.',
    points: [{ title: 'Common reasons', text: 'Ongoing itching or irritation, rashes, skin changes, eczema or psoriasis in the genital area, and lichen sclerosus.' }, referralPoint],
    benefits: ['Private, respectful assessment', 'Diagnosis of conditions that are often missed', 'Treatment options explained', 'Follow-up for long-term conditions']
  },
  'Hepatitis B or Hepatitis C management': {
    heading: 'Managing hepatitis B and C',
    intro: 'Hepatitis B and C are viral infections that can damage the liver over time, often without symptoms. Hepatitis C can usually be cured with oral medication, and hepatitis B can be monitored and treated to protect the liver.',
    points: [{ title: 'What to expect', text: 'A review of your blood tests and liver health, with treatment and monitoring recommended based on the results.' }, referralPoint],
    benefits: ['Assessment of your liver health', 'Access to effective treatment', 'Regular monitoring to protect your liver', 'Advice on protecting family members']
  },

  // Family practice
  'Preventive health & screening': {
    heading: 'Staying ahead of health problems',
    intro: 'Preventive care means checking for problems before they cause symptoms. Your provider recommends screening and vaccines based on your age, sex, family history, and lifestyle.',
    points: [
      { title: 'Common screening', text: 'Blood pressure, cholesterol, and diabetes checks, plus cervical, breast, and colon cancer screening.' },
      { title: 'How often', text: 'Many checks are every one to three years, depending on your results and risk. Your provider will let you know when you’re due.' }
    ],
    benefits: ['Problems found early, when they’re easier to treat', 'Screening matched to your age and risk', 'Vaccines kept up to date', 'Advice on healthy habits']
  },
  'Diagnosis and treatment of common illnesses': {
    heading: 'Care when you’re unwell',
    intro: 'Most everyday illnesses and minor injuries can be treated in a family practice or walk-in visit. Your provider examines you, explains what’s going on, and recommends treatment or tests if needed.',
    points: [
      { title: 'Common reasons', text: 'Colds and flu, ear, throat, sinus, and urinary infections, rashes, minor injuries, and stomach upsets.' },
      { title: 'When to go to emergency', text: 'Chest pain, trouble breathing, signs of stroke, severe bleeding, or a serious injury need emergency care. Call 911.' }
    ],
    benefits: ['Prompt assessment of new symptoms', 'Prescriptions when needed', 'Tests and referrals arranged', 'Advice on recovery and when to come back']
  },
  'Management of chronic conditions': {
    heading: 'Ongoing care for long-term conditions',
    intro: 'Conditions such as diabetes, high blood pressure, asthma, and thyroid problems need regular check-ins. Your family doctor monitors your health, adjusts treatment, and coordinates with specialists.',
    points: [
      { title: 'Regular check-ins', text: 'Visits to review symptoms, blood pressure, lab results, and medications, usually every few months.' },
      { title: 'Bring with you', text: 'Any home readings, such as blood pressure or blood sugar, and questions about how you’re managing day to day.' }
    ],
    benefits: ['Regular monitoring by a doctor who knows you', 'Medications adjusted as needed', 'Fewer complications over time', 'Specialist referrals when needed']
  },
  'Children’s routine health visits': {
    heading: 'Checkups as your child grows',
    intro: 'Routine visits track your child’s growth and development and give you a chance to ask about sleep, feeding, behaviour, and anything else on your mind.',
    points: [
      { title: 'What’s checked', text: 'Height, weight, developmental milestones, hearing and vision, and whether vaccinations are up to date.' },
      { title: 'Bring with you', text: 'Your child’s health card and vaccination record, and a list of any questions or concerns.' }
    ],
    benefits: ['Growth and development tracked', 'Concerns caught early', 'Vaccination record reviewed', 'Advice for parents at every stage']
  },
  'Mental health assessment, treatment and support': {
    heading: 'Support for your mental health',
    intro: 'Your family doctor is often the first place to get help with anxiety, depression, stress, sleep problems, or other mental health concerns. Your provider listens, assesses how you’re doing, and talks through treatment options with you.',
    points: [
      { title: 'Treatment options', text: 'Counselling referrals, practical strategies, and medication when appropriate, with regular follow-up.' },
      { title: 'In a crisis', text: 'If you’re thinking about harming yourself, call or text 988, or go to the nearest emergency department.' }
    ],
    benefits: ['A confidential place to talk', 'Assessment and diagnosis', 'Treatment options explained', 'Referrals to counselling and community supports']
  },
  'Minor skin procedures': {
    heading: 'Minor skin procedures in clinic',
    intro: 'Many small skin problems can be treated in a short clinic visit, usually with local freezing. Your provider examines the area first and explains the procedure and aftercare.',
    points: [
      { title: 'Common procedures', text: 'Removal of skin tags, warts, cysts, and small lesions, and skin biopsies.' },
      { title: 'Aftercare', text: 'You’ll get instructions for caring for the site. If tissue is sent to a lab, your provider will follow up with the results.' }
    ],
    benefits: ['Quick procedures in a familiar clinic', 'Local freezing for comfort', 'Suspicious spots checked and tested', 'Clear aftercare instructions']
  },
  'Medication review and management': {
    heading: 'Making sure your medications work together',
    intro: 'A medication review looks at everything you take, including prescriptions, over-the-counter medicines, and supplements, to check that each one is still needed, working well, and safe together.',
    points: [
      { title: 'Bring with you', text: 'All your medications in their original containers, or a complete list with doses.' },
      { title: 'Who it helps', text: 'People taking several medications, older adults, and anyone with side effects or questions about their treatment.' }
    ],
    benefits: ['Fewer side effects and interactions', 'Medications you no longer need stopped safely', 'Doses adjusted to what works', 'Clear instructions for taking them']
  },
  'Driver’s Medicals': {
    heading: 'What is a driver’s medical?',
    intro: 'A driver’s medical is an exam that checks you are medically fit to drive safely. In Alberta it is required for commercial licence classes, for drivers at certain ages, and sometimes after a change in health. The provider completes the form for you to submit.',
    points: [
      { title: 'What’s checked', text: 'Your vision, blood pressure, heart and nervous system, and any conditions or medications that could affect driving, such as diabetes, seizures, or sleep problems.' },
      { title: 'What to bring', text: 'The medical form you were sent, photo ID, your glasses or contact lenses, and a list of your medications. Driver’s medicals are usually not covered by Alberta Health, so ask about the fee.' }
    ],
    benefits: ['Exam and forms completed in one visit', 'Covers personal and commercial licence requirements', 'Helps you meet licensing deadlines', 'Flags health issues that could affect safe driving']
  },

  // Women's health
  'General Women’s Health': {
    heading: 'Everyday care for women',
    intro: 'General women’s health visits cover the concerns that come up at every stage of life, including periods, contraception, sexual health, pregnancy planning, and preventive screening.',
    points: [
      { title: 'Common reasons', text: 'Irregular or painful periods, birth control, sexual health testing, pregnancy planning, and breast or pelvic concerns.' },
      { title: 'Your visit', text: 'Your provider takes time to listen and explains your options so you can make decisions that suit you.' }
    ],
    benefits: ['Preventive care and screening', 'A private space to discuss sensitive concerns', 'Contraception and sexual health support', 'Referrals when specialist care is needed']
  },
  'Menopausal support & treatment': {
    heading: 'Support through menopause',
    intro: 'Menopause is a natural stage of life, but symptoms such as hot flashes, night sweats, poor sleep, mood changes, and vaginal dryness can affect how you feel day to day. Your provider helps you understand your options.',
    points: [
      { title: 'Treatment options', text: 'Hormone therapy, non-hormonal medications, and lifestyle approaches, chosen based on your symptoms and health history.' },
      { title: 'Long-term health', text: 'Menopause is also a good time to review your bone and heart health.' }
    ],
    benefits: ['Relief options for hot flashes and sleep problems', 'Hormone therapy explained, including risks and benefits', 'Bone and heart health reviewed', 'Ongoing follow-up']
  },
  'PAP smears': {
    heading: 'What is a PAP test?',
    intro: 'A PAP test collects a small sample of cells from the cervix to check for changes that could lead to cervical cancer. It takes only a few minutes and helps find problems early, when they’re easiest to treat.',
    points: [
      { title: 'What to expect', text: 'A speculum is used to see the cervix and a small brush collects the sample. It may feel uncomfortable but shouldn’t be painful.' },
      { title: 'Results', text: 'Your provider will contact you about your results and any follow-up that’s needed.' }
    ],
    benefits: ['Finds cell changes before they become cancer', 'Quick, in-office test', 'Follow-up arranged if results are abnormal', 'Peace of mind']
  },
  'IUD consultations and referrals': {
    heading: 'Is an IUD right for you?',
    intro: 'An IUD (intrauterine device) is a small, T-shaped device placed in the uterus to prevent pregnancy. It’s one of the most effective forms of birth control and lasts for several years.',
    points: [
      { title: 'Types', text: 'Hormonal and copper IUDs. Your provider explains how each works, how long it lasts, and possible side effects.' },
      { title: 'Next steps', text: 'Together you’ll decide whether an IUD suits you, and your provider will arrange insertion or a referral.' }
    ],
    benefits: ['More than 99% effective at preventing pregnancy', 'Lasts for years, depending on the type', 'Can be removed at any time', 'Options explained before you decide']
  }
}

// Heroes with a busy or bright photo that need a darker overlay behind the title.
const darkerHeroes = new Set(['drivers-medical'])

/** Service-specific copy for the split section under the hero. Services without an entry use the general visit text. */
const serviceAbout: Record<string, ServiceAbout> = {
  'medical-piercings': {
    heading: 'What is a medical piercing?',
    intro: 'A medical piercing is an ear piercing done in a clinic rather than a retail store or studio. The skin is cleaned with an antiseptic, placement is marked and checked with you first, and sterile, pre-packaged jewellery is used for each patient.',
    points: [
      { title: 'Who it suits', text: 'A popular choice for a child’s first piercing and for people with sensitive skin or metal allergies. Tell the clinic about allergies or health conditions such as diabetes before your visit.' },
      { title: 'Aftercare', text: 'You’ll leave with aftercare instructions. Earlobes usually heal faster than cartilage. Contact the clinic if you notice spreading redness, swelling, discharge, or a fever.' }
    ],
    // Photo: Unsplash (photo-1684439673105-63d343532f0b), formerly the hero image, free under the Unsplash License.
    photo: { src: 'https://images.unsplash.com/photo-1684439673105-63d343532f0b?auto=format&fit=crop&w=1400&q=85', alt: 'A woman in profile tucking her hair behind her ear to show a small drop earring', caption: '', position: 'center 40%' }
  },

  // Family practice
  'family-practice-walk-in-care': {
    heading: 'One clinic for everyday care',
    intro: 'Family practice covers the care most people need through the year: checkups and screening, new symptoms, ongoing conditions, prescriptions, and referrals to specialists when needed. Walk-in visits are there for problems that can’t wait for a booked appointment.',
    points: [
      { title: 'Family doctor', text: 'Registering with a family doctor means one provider who knows your history and follows your care over time. Some Zomak doctors are accepting new patients.' },
      { title: 'Walk-in visit', text: 'For minor illnesses and injuries such as infections, rashes, or sprains. For chest pain, trouble breathing, or other emergencies, call 911.' }
    ]
  },
  'drivers-medical': {
    heading: 'What is a driver’s medical?',
    intro: 'A driver’s medical is an exam that checks you are medically fit to drive safely. In Alberta it is required for commercial licence classes, for drivers at certain ages, and sometimes after a change in health. The provider completes the form for you to submit.',
    points: [
      { title: 'What’s checked', text: 'Your vision, blood pressure, heart and nervous system, and any conditions or medications that could affect driving, such as diabetes, seizures, or sleep problems.' },
      { title: 'What to bring', text: 'The medical form you were sent, photo ID, your glasses or contact lenses, and a list of your medications. Driver’s medicals are usually not covered by Alberta Health, so ask about the fee.' }
    ],
    photo: { src: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1400&q=85', alt: 'A driver’s hand on the steering wheel of a car', caption: '' }
  },

  // Women's health
  'womens-health-care': {
    heading: 'Care for every stage of life',
    intro: 'Women’s health visits cover preventive care and the concerns that change over a lifetime, from periods and contraception to pregnancy, menopause, and screening. You can talk openly about symptoms and decide on next steps with your provider.',
    points: [
      { title: 'Screening and contraception', text: 'Cervical screening (PAP tests), birth control options, and IUD consultations and referrals.' },
      { title: 'Menopause', text: 'Support for hot flashes, sleep changes, mood, and other symptoms, including a discussion of treatment options and whether they suit you.' }
    ]
  },

  // Pediatric care (referral required)
  'pediatric-care': {
    heading: 'Specialist care for children',
    intro: 'Pediatric care is specialist medical care for babies, children, and teens. A pediatrician looks at your child’s symptoms alongside their growth and development, and works with your family doctor on a plan and follow-up.',
    points: [
      { title: 'What it covers', text: 'Newborn concerns, ADHD and autism assessments, growth and development, and short-term or ongoing illness.' },
      { title: 'Referral needed', text: 'Ask your family doctor or walk-in doctor for a referral. They can fax it to 403-538-6747, and the clinic will contact you to book.' }
    ]
  },
  'newborn-infant-care': {
    heading: 'Support in the first months',
    intro: 'The first year brings a lot of questions. A pediatrician can assess newborn and infant health concerns, including feeding, weight gain, sleep, and early development, and help you know what’s normal and what needs follow-up.',
    points: [
      { title: 'Common reasons', text: 'Feeding or weight concerns, jaundice, reflux, rashes, breathing or sleep worries, and questions about early milestones.' },
      { title: 'Referral needed', text: 'Your family doctor can fax a referral to 403-538-6747. For a baby who is very unwell, has a fever under 3 months, or is struggling to breathe, go to emergency.' }
    ]
  },
  'adhd-assessment-management': {
    heading: 'Understanding ADHD',
    intro: 'ADHD can affect attention, activity level, and impulse control at home and at school. An assessment looks at how your child is doing across settings so the pediatrician can tell whether ADHD, or something else, explains the challenges.',
    points: [
      { title: 'The assessment', text: 'Expect questions about development, behaviour, sleep, and school. Questionnaires from parents and teachers are often part of it, so bring report cards or school notes.' },
      { title: 'Ongoing care', text: 'If ADHD is diagnosed, management may include behaviour and school strategies, medication when appropriate, and regular follow-up. A referral is required.' }
    ]
  },
  'autism-spectrum-assessment-support': {
    heading: 'Assessment and next steps',
    intro: 'Autism affects how a child communicates, interacts, and experiences the world, and every child is different. A pediatric assessment looks at development and behaviour to understand your child’s strengths and needs.',
    points: [
      { title: 'Signs to mention', text: 'Delayed speech, limited eye contact or interest in others, repetitive behaviours, strong routines, or sensitivity to sound, touch, or texture.' },
      { title: 'After the visit', text: 'You’ll talk through findings and practical next steps, which may include therapy, school supports, and other services. A referral is required.' }
    ]
  },
  'growth-development-support': {
    heading: 'Tracking how your child grows',
    intro: 'Children grow and reach milestones at their own pace, but some patterns need a closer look. A pediatrician reviews growth charts, milestones, and family history to understand what’s happening and whether testing or support is needed.',
    points: [
      { title: 'Reasons to ask', text: 'Slow or rapid growth, being much shorter or taller than expected, early or late puberty, or delays in speech, movement, or social skills.' },
      { title: 'Follow-up', text: 'Many concerns are monitored over time with regular measurements. Bring any past growth records you have. A referral is required.' }
    ]
  },
  'pediatric-acute-chronic-illness-management': {
    heading: 'Care for short and long-term illness',
    intro: 'Some childhood illnesses need a specialist, whether it’s a sudden problem that isn’t settling or a condition your child lives with every day. A pediatrician helps confirm the diagnosis and build a plan your family can manage.',
    points: [
      { title: 'Examples', text: 'Asthma, recurring infections, ongoing stomach or bowel problems, allergies, and other conditions that need regular review.' },
      { title: 'Working together', text: 'The pediatrician coordinates with your family doctor and other specialists as needed. A referral is required, faxed to 403-538-6747.' }
    ]
  },

  // Internal medicine (referral required)
  'internal-medicine-specialist-care': {
    heading: 'What is internal medicine?',
    intro: 'Internal medicine specialists, or internists, diagnose and manage complex adult health problems. They are often consulted when there are several conditions at once, symptoms without a clear cause, or test results that need a specialist’s review.',
    points: [
      { title: 'Common reasons', text: 'Heart and stroke risk, kidney or liver test changes, memory concerns, osteoporosis, unexplained pain or fatigue, and managing multiple conditions.' },
      { title: 'Referral needed', text: 'Your family doctor or walk-in doctor can fax a referral to 403-538-6747. The clinic will contact you once it’s received.' }
    ]
  },

  // Men's health
  'testosterone-replacement': {
    heading: 'Is it low testosterone?',
    intro: 'Testosterone naturally declines with age, but some men have levels low enough to cause symptoms. Diagnosis is based on both symptoms and blood tests, usually taken in the morning, because tiredness and low mood can have many other causes.',
    points: [
      { title: 'Common symptoms', text: 'Low energy, reduced sex drive, erectile changes, loss of muscle strength, and changes in mood or concentration.' },
      { title: 'Treatment', text: 'If treatment is appropriate, options include gels and injections, with regular blood tests and check-ins to monitor how you’re doing.' }
    ],
    // Photo: Unsplash (photo-1791573391785-f9442631ffdd, Ernest Flowers), free under the Unsplash License.
    photo: { src: '/images/services/mens-health-strong-studio.jpg', alt: 'A fit, muscular man smiling in a studio', caption: '', position: 'center 30%' }
  },
  'shockwave-for-erectile-dysfunction': {
    heading: 'What is shockwave therapy?',
    intro: 'Low-intensity shockwave therapy uses gentle sound waves applied to the penis, with the aim of improving blood flow. It’s non-invasive, needs no anaesthetic, and is usually given as a series of short sessions.',
    points: [
      { title: 'Who it may suit', text: 'Men with erectile dysfunction related to blood flow. A provider first reviews your health, since ED can be an early sign of heart disease or diabetes.' },
      { title: 'What to expect', text: 'Results vary and research is ongoing. Your provider will explain the evidence, alternatives, and how many sessions are typically recommended.' }
    ],
    // Photo: Unsplash (photo-1757489858033-5648a7d00969, Dev Benjamin), free under the Unsplash License.
    photo: { src: '/images/services/mens-health-couple-garden.jpg', alt: 'A smiling middle-aged couple embracing in a garden', caption: '' }
  },
  trimix: {
    heading: 'What is Trimix?',
    intro: 'Trimix is a prescription combination of three medications that relax blood vessels in the penis to produce an erection. It’s injected shortly before sex and is often an option when pills haven’t worked or aren’t suitable.',
    points: [
      { title: 'Getting started', text: 'Your provider sets the right dose and teaches you how to inject safely, usually with a first dose in clinic.' },
      { title: 'Safety', text: 'An erection lasting more than 4 hours is a medical emergency, so go to emergency right away. Follow-up visits help adjust the dose.' }
    ],
    // Photo: Unsplash (photo-1607081692251-d689f1b9af84, Marc Kleen), free under the Unsplash License.
    photo: { src: '/images/services/mens-health-man-street-smiling.jpg', alt: 'A smiling man in an orange jacket on a leafy street', caption: '' }
  },
  bocox: {
    heading: 'What is Bocox?',
    intro: 'Bocox is a botulinum toxin injection into the penis, used off-label for erectile dysfunction. It’s thought to relax smooth muscle and improve blood flow, and is still being studied.',
    points: [
      { title: 'Consultation first', text: 'A provider reviews the cause of your ED, your health, and other treatment options before deciding together whether Bocox is appropriate.' },
      { title: 'What to know', text: 'Evidence is still developing and results vary. Ask about expected effects, how long they may last, side effects, and the cost.' }
    ],
    // Photo: Unsplash (photo-1655759738595-418970010986, Omar Lopez), free under the Unsplash License.
    photo: { src: '/images/services/mens-health-couple-laughing.jpg', alt: 'A couple laughing together at home', caption: '' }
  },
  'p-shot-priapus-shot': {
    heading: 'What is the P-Shot?',
    intro: 'The P-Shot uses platelet-rich plasma (PRP) made from a small sample of your own blood. The blood is spun to concentrate the platelets, and the PRP is injected into the penis with numbing to help with comfort.',
    points: [
      { title: 'What it aims to do', text: 'PRP contains growth factors that may support tissue and blood flow. It’s used for erectile function concerns, though research on results is limited.' },
      { title: 'The visit', text: 'Expect a blood draw, preparation of the PRP, and the injection in one visit. Your provider will review whether it suits you and what to expect.' }
    ],
    // Photo: Unsplash (photo-1639772823849-6efbd173043c, Akram Huseyn), free under the Unsplash License.
    photo: { src: '/images/services/mens-health-blood-sample.jpg', alt: 'A gloved hand holding a blood sample tube in a lab', caption: '' }
  },

  // Specialty wellness
  'o-shot-orgasm-shot': {
    heading: 'What is the O-Shot?',
    intro: 'The O-Shot uses platelet-rich plasma (PRP) prepared from your own blood, injected into specific areas of the vulva and vagina after numbing. It’s offered to women seeking support with sexual wellness, sensation, or comfort.',
    points: [
      { title: 'What to know', text: 'PRP contains growth factors that may support tissue health. Research is still limited and results vary from person to person.' },
      { title: 'Private consultation', text: 'Your provider reviews your symptoms and health history first, explains other options, and helps you decide whether treatment is right for you.' }
    ]
  },

  // Aesthetics
  botox: {
    heading: 'How Botox works',
    intro: 'Botox is a purified protein injected in small amounts to relax specific facial muscles, which softens lines caused by expression. It’s a quick in-office treatment with little downtime.',
    points: [
      { title: 'Common areas', text: 'Forehead lines, frown lines between the brows, and crow’s feet around the eyes.' },
      { title: 'What to expect', text: 'Results appear over several days to two weeks and usually last about 3 to 4 months. Mild redness or bruising at injection sites is common.' }
    ],
    photo: { src: '/images/services/aesthetics-botox-consultation.jpg', alt: 'A provider in a mask and gloves reviewing a patient’s face as she looks in a hand mirror', caption: '', position: 'center 30%' }
  },
  fillers: {
    heading: 'How dermal fillers work',
    intro: 'Dermal fillers are gels, most often made with hyaluronic acid, that are injected under the skin to restore volume, smooth folds, or enhance contours. Results are visible right away.',
    points: [
      { title: 'Common areas', text: 'Lips, cheeks, under-eye hollows, smile lines, and the jawline or chin.' },
      { title: 'What to expect', text: 'Some swelling or bruising for a few days is normal. Depending on the product and area, results often last 6 to 18 months.' }
    ],
    photo: { src: '/images/aesthetics-facial-planning.jpg', alt: 'A woman’s face with contour lines drawn across the cheek, lips, and jaw', caption: '' }
  },
  'prp-hair-treatment-restoration': {
    heading: 'What is PRP?',
    intro: 'Platelet-rich plasma (PRP) is made from a small sample of your own blood, spun to concentrate the platelets and growth factors. It’s then applied to the scalp or face to support hair growth or skin rejuvenation.',
    points: [
      { title: 'Hair', text: 'Injected into areas of thinning to support the hair follicles. A series of sessions is usually recommended, and results build gradually over months.' },
      { title: 'Face', text: 'Used to improve skin texture, tone, and fine lines. Expect some redness and mild swelling for a day or two.' }
    ],
    photo: { src: '/images/aesthetics-prp-consultation.jpg', alt: 'A provider talking with a patient in a treatment room', caption: '' }
  },
  'vampire-breast-lift': {
    heading: 'What is a Vampire Breast Lift?',
    intro: 'The Vampire Breast Lift is a non-surgical treatment that uses platelet-rich plasma (PRP) from your own blood to support skin quality and a more refreshed appearance. It isn’t a surgical lift or augmentation, so changes are subtle.',
    points: [
      { title: 'The visit', text: 'A small blood draw, preparation of the PRP, and injections after numbing. Most people return to normal activities soon after.' },
      { title: 'Consultation first', text: 'Your provider will review your goals, health history, and realistic results, including how it compares with other options.' }
    ],
    // Photo: Unsplash (photo-1733685373532-e67c3f68786a, Alexander Mass), free under the Unsplash License.
    photo: { src: '/images/services/aesthetics-treatment-plan.jpg', alt: 'A provider writing up a treatment plan during a consultation', caption: '' }
  },
  'vampire-wing-lift': {
    heading: 'What is a Vampire Wing Lift?',
    intro: 'The Vampire Wing Lift is a non-surgical treatment that uses platelet-rich plasma (PRP) from your own blood to rejuvenate the outer labia, with the aim of improving fullness and skin appearance.',
    points: [
      { title: 'The visit', text: 'A small blood draw, preparation of the PRP, and injections after numbing, all in a private clinical setting.' },
      { title: 'What to know', text: 'Results are gradual and vary from person to person. Your provider will discuss your goals, expected results, and aftercare.' }
    ],
    // Photo: Unsplash (photo-1733685372988-69a356984436, Alexander Mass), free under the Unsplash License.
    photo: { src: '/images/services/aesthetics-provider-clinic.jpg', alt: 'A provider in a white coat holding a clipboard in a bright treatment room', caption: '' }
  },

  // Home care
  'respite-care': {
    heading: 'Time to rest, without worry',
    intro: 'Caring for a loved one is rewarding and demanding. Respite care brings a trained caregiver into the home for a few hours or longer, so family caregivers can rest, work, attend appointments, or simply take a break.',
    points: [
      { title: 'What’s included', text: 'Companionship, help with meals and daily routines, personal care, and keeping your loved one safe and comfortable.' },
      { title: 'Flexible scheduling', text: 'Book occasional visits or regular coverage. Contact the Home Care team to talk through your family’s needs.' }
    ]
  },
  'elderly-care': {
    heading: 'Support to stay at home',
    intro: 'Many seniors want to stay in their own homes as they age. In-home care provides practical daily help so they can live safely and comfortably, with routines and independence that matter to them.',
    points: [
      { title: 'Everyday help', text: 'Meal preparation, light housekeeping, medication reminders, mobility support, and companionship.' },
      { title: 'Planned with family', text: 'Care is arranged around the client’s needs and preferences, and updated as those needs change.' }
    ]
  },
  'personal-care': {
    heading: 'Respectful help with daily care',
    intro: 'Personal care is hands-on help with the tasks that become harder with age, illness, injury, or disability. Caregivers support each client’s comfort and privacy while helping them stay as independent as possible.',
    points: [
      { title: 'What’s included', text: 'Bathing, grooming, dressing, toileting, and help moving safely around the home.' },
      { title: 'When it helps', text: 'After a hospital stay or surgery, during illness, or when daily routines have become difficult to manage alone.' }
    ]
  },
  'client-directed-homecare-invoicing-program': {
    heading: 'What is Client-Directed Home Care Invoicing?',
    intro: 'Client-Directed Home Care Invoicing (CDHCI) is an Alberta Health Services program that lets eligible home care clients choose their own approved home care provider. Zomak Home Care is an approved provider under the program.',
    points: [
      { title: 'Who can use it', text: 'Clients who have been assessed by AHS Home Care and approved for the program. Your AHS case manager can confirm eligibility.' },
      { title: 'How it works', text: 'You choose Zomak Home Care, agree on a care schedule, and services are invoiced through the program. Contact the Home Care team to get started.' }
    ]
  }
}

const clinicInteriorPhotos: Record<string, { src: string; alt: string; caption: string }> = {
  'griffin-road-medical-clinic': { src: '/images/locations/griffin-road-photo-exam-room-blue.webp', alt: 'Exam room at Zomak Griffin Road in Cochrane', caption: 'Exam room at Zomak Griffin Road' },
  'centre-street-north-medical-clinic': { src: '/images/locations/centre-street-exam-room.webp', alt: 'Exam room at Zomak Centre Street in Calgary', caption: 'Exam room at Zomak Centre Street' },
  lewisburg: { src: '/images/locations/lewisburg-reception.jpg', alt: 'Reception at Zomak Lewisburg in Calgary', caption: 'Reception at Zomak Lewisburg' },
  northmount: { src: '/images/locations/northmount-waiting-room.webp', alt: 'Waiting room at Zomak Northmount in Calgary', caption: 'Waiting room at Zomak Northmount' },
  fairview: { src: '/images/locations/fairview-hero.jpg', alt: 'Zomak Fairview clinic in Calgary', caption: 'Zomak Fairview' }
}

/** People-focused photos for the split section, by category. Categories not listed fall back to a photo of the clinic itself. */
const categoryAboutPhotos: Record<string, NonNullable<ServiceAbout['photo']>> = {
  "Women's Health": { src: '/images/home-aesthetics-cta-group.jpg', alt: 'Four smiling women lying side by side', caption: '', position: 'center 35%' },
  'Family Practice': { src: '/images/services/family-practice-cta.jpg', alt: 'Parents and children laughing together at home', caption: '' },
  'Pediatric Care': { src: '/images/services/pediatric-care-cta-family.jpg', alt: 'Parents sitting on the floor at home with their toddler', caption: '' },
  "Men's Health": { src: '/images/services/mens-health-training-pair.jpg', alt: 'Two men training outdoors', caption: '' },
  'Internal Medicine': { src: '/images/services/internal-medicine-consultation.jpg', alt: 'A clinician reviewing notes on a tablet with a patient', caption: '' },
  'Zomak Home Care': { src: '/images/services/home-care-family-support.jpg', alt: 'Zomak Home Care caregiver supporting a client at home', caption: '' }
}

/** Clinics that list this service, or (for sub-services) any service in the same category. */
function getServiceLocations(service: (typeof services)[number]) {
  const exact = locations.filter((location) => location.services.includes(service.title))
  if (exact.length) return exact
  const categoryTitles = services.filter((item) => item.category === service.category).map((item) => item.title)
  return locations.filter((location) => categoryTitles.some((title) => location.services.includes(title)))
}

/** A real Zomak clinic photo for the "what to expect" section, so the hero image isn't shown twice. */
function getAboutPhoto(service: (typeof services)[number], clinics: (typeof locations)[number][], seed: string, heroImage: string) {
  const categoryPhoto = categoryAboutPhotos[service.category]
  if (categoryPhoto && categoryPhoto.src !== heroImage) return categoryPhoto
  const withPhotos = clinics.filter((clinic) => clinicInteriorPhotos[clinic.slug])
  if (!withPhotos.length) {
    return { src: '/images/locations/zomak-reception-front-desk.jpg', alt: 'Zomak clinic reception desk', caption: 'Zomak clinic reception' }
  }
  // Vary the clinic by service so neighbouring pages don't all show the same room.
  const hash = [...seed].reduce((total, char) => total + char.charCodeAt(0), 0)
  return clinicInteriorPhotos[withPhotos[hash % withPhotos.length].slug]
}

function PanelPhysicianPage() {
  const centre = locations.find((item) => item.slug === 'centre-street-north-medical-clinic')!
  const whatToBring = [
    { title: 'Valid identification', description: 'Government-issued photo ID or valid passport', icon: ShieldCheck },
    { title: 'IRCC instructions', description: 'Official correspondence and IME, UMI or UCI number, if issued', icon: FileText },
    { title: 'Prescription medications', description: 'Bring all current prescription medications or a complete medication list', icon: Pill },
    { title: 'Medical reports', description: 'Relevant reports about existing or previous medical conditions', icon: FileText },
    { title: 'Vision aids', description: 'Eyeglasses or contact lenses if worn', icon: Glasses },
    { title: 'Language support', description: 'Arrange an interpreter if you cannot complete the examination in English', icon: Info }
  ]
  const visitFlow = [
    { step: '01', title: 'Confirm Requirements', description: 'Contact Centre Street to verify specific requirements for your visa type.' },
    { step: '02', title: 'Review & Exam', description: 'In-clinic identity verification and full physical examination.' },
    { step: '03', title: 'Partner Testing & Submission', description: `${offsiteTestingNotice} Complete the testing within the timeframe Centre Street provides so results can be reviewed and submitted.` }
  ]

  return (
    <div className="min-h-screen overflow-x-hidden bg-white pt-16 text-[#333333]">
      <header className="grid w-full min-w-0 overflow-hidden bg-[#EAF7F6] lg:grid-cols-[1.02fr_0.98fr]">
        <div className="flex min-w-0 flex-col justify-center px-7 py-12 sm:px-12 lg:px-16 lg:py-20">
          <h1 className="max-w-[700px] font-serif text-[39px] leading-[1.03] sm:text-[58px] lg:text-[66px]">IRCC Panel Physician in Calgary</h1>
          <p className="mt-6 max-w-[650px] text-[18px] leading-8 text-[#333333]/72">An IRCC-approved panel physician completes the official medical examination required for Canadian immigration applications.</p>
          <p className="mt-3 max-w-[650px] text-[15px] leading-7 text-[#333333]/62">
            Book your IRCC medical exam at{' '}
            <Link href={`/locations/${centre.slug}`} className="font-medium text-ink underline underline-offset-4 hover:text-teal-text">
              Zomak Centre Street
            </Link>
            . The clinic also offers family practice and international visa medicals. IRCC makes the final immigration decision.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href={centreStreetIrccBookingUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#333333] px-6 py-3 text-sm font-medium text-white no-underline transition hover:bg-teal hover:text-ink-dark">Book an IRCC medical <ExternalLink size={15} /></a>
            <a href={centreStreetImmigrationPhoneHref} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#333333]/20 px-6 py-3 text-sm font-medium text-[#333333] no-underline transition hover:border-[#2AA7A1] hover:text-[#247F7A]"><Phone size={16} />Immigration desk {centreStreetImmigrationPhone}</a>
          </div>
        </div>
        <div className="relative min-h-[360px] lg:min-h-[650px]"><img src={centre.heroImageUrl} alt={centre.heroImageAlt} className="absolute inset-0 h-full w-full object-cover" /></div>
      </header>

      <section className="w-full px-5 py-16 sm:px-10 lg:px-16 lg:py-24">
        <div className="mx-auto grid w-full max-w-[1400px] gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <div>
            <h2 className="font-serif text-[38px] leading-[1.08] sm:text-[50px]">What a panel physician does</h2>
            <p className="mt-5 text-[17px] leading-8 text-[#333333]/70">A panel physician is approved by Immigration, Refugees and Citizenship Canada to perform official medical exams for permanent residence and for some visitors, students and workers.</p>
            <a href="https://www.cic.gc.ca/pp-md/pp-list.aspx" target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#247F7A]">View the official IRCC directory <ExternalLink size={14} /></a>
          </div>
          <dl className="border-y border-[#333333]/15">
            {[['Clinic responsibility', 'The panel physician records and submits your medical information through the IRCC process.'], ['IRCC responsibility', 'IRCC reviews the submitted information and makes the final decision on your application.'], ['Testing locations', offsiteTestingNotice]].map(([term, description]) => <div className="grid gap-2 border-b border-[#333333]/15 py-6 last:border-0 sm:grid-cols-[180px_1fr]" key={term}><dt className="font-medium">{term}</dt><dd className="text-[16px] leading-7 text-[#333333]/68">{description}</dd></div>)}
          </dl>
        </div>
      </section>

      <section id="prepare-for-your-appointment" className="w-full scroll-mt-24 bg-[#F4F6F7] px-5 py-16 sm:px-10 lg:px-16 lg:py-24">
        <div className="mx-auto w-full max-w-[1400px]">
          <div className="max-w-[760px]"><h2 className="font-serif text-[38px] leading-[1.08] sm:text-[50px]">Prepare for your appointment</h2><p className="mt-5 text-[17px] leading-8 text-[#333333]/68">Confirm your IRCC instructions with Centre Street and bring the information needed to complete your examination.</p></div>
          <div className="mt-12 grid border-y border-[#333333]/15 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="py-9 lg:pr-14">
              <h3 className="font-serif text-[28px]">Bring these items</h3>
              <ul className="mt-6 grid gap-x-10 gap-y-6 sm:grid-cols-2">
                {whatToBring.map((item) => <li className="flex gap-4" key={item.title}><item.icon className="mt-1 shrink-0 text-[#2AA7A1]" size={20} /><div><p className="font-medium">{item.title}</p><p className="mt-1 text-[14px] leading-6 text-[#333333]/65">{item.description}</p></div></li>)}
              </ul>
            </div>
            <div className="border-t border-[#333333]/15 py-9 lg:border-l lg:border-t-0 lg:pl-14">
              <h3 className="font-serif text-[28px]">How the appointment works</h3>
              <ol className="mt-6 space-y-6">
                {visitFlow.map((item, index) => <li className="grid grid-cols-[34px_1fr] gap-3" key={item.step}><span className="font-serif text-[18px] text-[#247F7A]">{index + 1}.</span><div><p className="font-medium">{item.title}</p><p className="mt-1 text-[14px] leading-6 text-[#333333]/65">{item.description}</p></div></li>)}
              </ol>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full px-5 py-16 sm:px-10 lg:px-16 lg:py-24">
        <div className="mx-auto grid w-full max-w-[1400px] gap-12 lg:grid-cols-2 lg:gap-24">
          <div><h2 className="font-serif text-[36px] leading-tight sm:text-[44px]">Fees and additional testing</h2><p className="mt-5 text-[16px] leading-8 text-[#333333]/68">Fees may include the clinic examination, partner-facility laboratory or X-ray services, repeat testing, follow-up review or late cancellation. Confirm current prices and payment methods before booking.</p><a className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#247F7A]" href={centreStreetIrccDetailsUrl} target="_blank" rel="noopener noreferrer">Review current Centre Street details <ExternalLink size={14} /></a></div>
          <div><h2 className="font-serif text-[36px] leading-tight sm:text-[44px]">After the examination</h2><p className="mt-5 text-[16px] leading-8 text-[#333333]/68">Complete any required laboratory testing and chest X-ray at the designated partner facilities. Centre Street reviews the results and submits the medical information through eMedical. The clinic contacts you if repeat testing or follow-up is required.</p><p className="mt-4 text-[16px] leading-8 text-[#333333]/68">{centreStreetIrccStatusTiming}</p></div>
        </div>
      </section>

      <ImmigrationCancellationPolicy />

      <section id="book-ircc-medical" className="w-full scroll-mt-24 bg-[#BFEAE7] px-5 py-16 sm:px-10 lg:px-16 lg:py-20">
        <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-[620px]"><h2 className="font-serif text-[38px] leading-tight sm:text-[48px]">Book your IRCC medical exam</h2><p className="mt-3 text-[16px] leading-7 text-[#333333]/68">{centreStreetIrccBookingInstructions}</p><Link href={`/locations/${centre.slug}`} className="mt-3 inline-block text-sm underline underline-offset-4">Family practice contact</Link></div>
          <div className="flex flex-col gap-3 sm:flex-row"><a href={centreStreetImmigrationPhoneHref} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#333333]/20 px-6 py-3 text-sm font-medium"><Phone size={16} />Immigration desk {centreStreetImmigrationPhone}</a><a href={centreStreetIrccBookingUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#333333] px-6 py-3 text-sm font-medium text-white">Book an IRCC medical <ExternalLink size={15} /></a></div>
        </div>
      </section>
    </div>
  )
}

function getFocusedServiceHighlights(title: string) {
  return [
    `Focused assessment for ${title.toLowerCase()}`,
    'Individualized recommendations based on your health history',
    'Clear follow-up, testing, treatment, or referral guidance'
  ]
}

function getServiceCardImage(category: string, title: string, fallback: string) {
  const imagesByCategory: Record<string, Record<string, string>> = {
    'Internal Medicine': {
      'Comprehensive care of chronic medical conditions': '/images/services/internal-medicine-chronic.jpg',
      'Cardiovascular risk assessment and risk reduction / stroke prevention clinics': '/images/services/internal-medicine-cardiovascular.jpg',
      'Chronic kidney disease, proteinuria or hematuria': '/images/services/internal-medicine-kidney.jpg',
      'Cognitive impairment or suspected dementia': '/images/services/internal-medicine-cognitive.jpg',
      'Bone health and osteoporosis': '/images/services/internal-medicine-bone.jpg',
      // Weekly pill organizer: Unsplash (photo-1727657409504-e2b82feba141, Jason Gooljar), free under the Unsplash License.
      'Coordinating care for multiple comorbidities': '/images/services/internal-medicine-comorbidities.jpg',
      'Hypermobility assessment': '/images/services/internal-medicine-exam.jpg',
      'Medically unexplained symptoms': '/images/services/internal-medicine-consultation.jpg',
      'Unexplained myalgias and arthralgias, fibromyalgia': '/images/services/internal-medicine-myalgia-fibromyalgia.jpg',
      'Abnormal liver enzymes': '/images/services/internal-medicine-liver-enzymes.jpg',
      'Genital dermatology': '/images/services/internal-medicine-genital-dermatology.jpg',
      'Hepatitis B or Hepatitis C management': '/images/services/internal-medicine-hepatitis.jpg'
    },
    'Family Practice': {
      'Preventive health & screening': '/images/services/internal-medicine-blood-pressure.jpg',
      'Diagnosis and treatment of common illnesses': '/images/services/internal-medicine-exam.jpg',
      'Management of chronic conditions': '/images/services/internal-medicine-diabetes.jpg',
      'Children’s routine health visits': '/images/services/pediatric-care-hero.jpg',
      'Mental health assessment, treatment and support': '/images/services/internal-medicine-consultation.jpg',
      'Minor skin procedures': '/images/services/internal-medicine-genital-dermatology.jpg',
      'Medication review and management': 'https://images.unsplash.com/photo-1624711076872-ecdbc5ade023?auto=format&fit=crop&w=1200&q=85',
      'Driver’s Medicals': 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1200&q=85'
    },
    "Women's Health": {
      'General Women’s Health': '/images/services/womens-health-hero.jpg',
      'Menopausal support & treatment': '/images/services/womens-health-menopause.jpg',
      'PAP smears': '/images/services/womens-health-pap-smear.jpg',
      'IUD consultations and referrals': '/images/services/womens-health-iud.jpg'
    },
    "Men's Health": {
      'P-Shot (Priapus Shot)': '/images/services/mens-health-p-shot-prp.jpg',
      Bocox: '/images/services/mens-health-bocox-treatment.jpg',
      'Shockwave for Erectile Dysfunction': '/images/services/mens-health-shockwave-graphic.jpg',
      Trimix: '/images/services/mens-health-trimix-graphic.jpg',
      'Testosterone Replacement': '/images/services/mens-health-running.jpg'
    }
  }

  return imagesByCategory[category]?.[title] || fallback
}

'use client'

import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { Suspense, useState } from 'react'
import { ArrowRight, MapPin, Search, X } from 'lucide-react'

import { getProviderLocationLabels, providers } from '@/data/providers'
import { clinicOptions } from '@/lib/clinicNavigation'

type Provider = (typeof providers)[number]

const availabilityFilters = [
  { label: 'All', value: '' },
  { label: 'Accepting new patients', value: 'accepting-new-patients' },
  { label: 'Referral required', value: 'referral-required' }
]

function matchesAvailability(provider: Provider, value: string) {
  if (value === 'accepting-new-patients') return provider.role.startsWith('Family Physician') && provider.status.startsWith('Accepting New Patients')
  if (value === 'referral-required') return provider.status === 'Referral Required'
  return true
}

function getDirectoryAffiliation(provider: Provider) {
  if (provider.slug === 'izuchukwu-ezeh') return 'Rotating specialist · All locations'
  if (provider.slug === 'chika-olijo') return 'Northmount & Fairview'
  return provider.location.replace(/^Zomak\s+/i, '')
}

export default function DoctorsPage() {
  return (
    <div id="provider-directory">
      <Suspense fallback={<div className="min-h-screen bg-white" />}>
        <DoctorsDirectory />
      </Suspense>
    </div>
  )
}

function DoctorsDirectory() {
  const searchParams = useSearchParams()
  const legacyFilter = searchParams.get('filter') ?? ''
  // Old links used ?filter=Zomak%20Lewisburg for clinics; keep them working.
  const initialClinic = searchParams.get('clinic') ?? (legacyFilter.startsWith('Zomak ') ? legacyFilter : '')
  const initialAvailability = availabilityFilters.some(({ value }) => value === legacyFilter) ? legacyFilter : ''

  const [availability, setAvailability] = useState(initialAvailability)
  const [clinic, setClinic] = useState(initialClinic)
  const [query, setQuery] = useState('')

  function syncUrl(nextAvailability: string, nextClinic: string) {
    const url = new URL(window.location.href)
    if (nextAvailability) url.searchParams.set('filter', nextAvailability)
    else url.searchParams.delete('filter')
    if (nextClinic) url.searchParams.set('clinic', nextClinic)
    else url.searchParams.delete('clinic')
    window.history.replaceState({}, '', `${url.pathname}${url.search}${url.hash}`)
  }

  const normalizedQuery = query.trim().toLowerCase()
  const filtered = providers.filter(
    (provider) =>
      matchesAvailability(provider, availability) &&
      (!clinic || getProviderLocationLabels(provider).includes(clinic)) &&
      (!normalizedQuery || `${provider.name} ${provider.role}`.toLowerCase().includes(normalizedQuery))
  )
  const hasFilters = Boolean(availability || clinic || normalizedQuery)

  function clearFilters() {
    setAvailability('')
    setClinic('')
    setQuery('')
    syncUrl('', '')
  }

  return (
    <section className="min-h-screen bg-white pt-16 text-ink antialiased">
      {/* Page header */}
      <div className="bg-white">
        <div className="mx-auto max-w-[1400px] px-6 pb-6 pt-10 sm:px-10 sm:pb-8 sm:pt-14 lg:px-16">
          <h1 className="font-serif text-[clamp(2.25rem,4.4vw,3.5rem)] font-normal leading-[1.05] tracking-tight">Our providers</h1>
        </div>
      </div>

      {/* Filters */}
      <div className="border-y border-ink/10 bg-white/95 sm:sticky sm:top-16 sm:z-40 sm:backdrop-blur-md">
        {/* Phones: full-width search, then clinic dropdown + sideways-scrolling chips. Desktop: chips left, dropdown + search right. */}
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center gap-2 px-6 py-4 sm:px-10 lg:flex-nowrap lg:px-16">
          <div role="group" aria-label="Filter by availability" className="order-3 -mr-6 flex min-w-0 flex-1 gap-2 overflow-x-auto pr-6 [scrollbar-width:none] sm:mr-0 sm:pr-0 lg:order-1 lg:flex-none [&::-webkit-scrollbar]:hidden">
            {availabilityFilters.map((option) => {
              const selected = availability === option.value
              return (
                <button
                  key={option.label}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => {
                    setAvailability(option.value)
                    syncUrl(option.value, clinic)
                  }}
                  className={`min-h-11 shrink-0 whitespace-nowrap rounded-full border px-4 text-sm transition-colors ${selected ? 'border-ink bg-ink text-white' : 'border-ink/15 bg-white text-ink hover:border-ink/40'}`}
                >
                  {option.label}
                </button>
              )
            })}
          </div>

          <label className="relative order-2 shrink-0 lg:ml-auto">
            <span className="sr-only">Clinic</span>
            <select
              value={clinic}
              onChange={(event) => {
                setClinic(event.target.value)
                syncUrl(availability, event.target.value)
              }}
              className="min-h-11 appearance-none rounded-full border border-ink/15 bg-white pl-4 pr-9 text-sm text-ink hover:border-ink/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal-text"
            >
              <option value="">All clinics</option>
              {clinicOptions.map(({ shortName }) => (
                <option key={shortName} value={`Zomak ${shortName}`}>
                  {shortName}
                </option>
              ))}
            </select>
            <span aria-hidden="true" className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-ink/60">▾</span>
          </label>

          <label className="relative order-1 w-full lg:order-3 lg:w-64">
            <span className="sr-only">Search providers by name</span>
            <Search size={15} aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink/50" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by name"
              className="min-h-11 w-full rounded-full border border-ink/15 bg-white pl-9 pr-4 text-sm text-ink placeholder:text-ink/45 hover:border-ink/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-teal-text"
            />
          </label>
        </div>
      </div>

      {/* Results */}
      <div className="mx-auto max-w-[1400px] px-6 pb-14 pt-8 sm:px-10 lg:px-16 lg:pb-16">
        <div className="mb-6 flex items-center justify-between gap-4">
          <p role="status" className="text-sm text-ink/70">
            {filtered.length} {filtered.length === 1 ? 'provider' : 'providers'}
          </p>
          {hasFilters && (
            <button type="button" onClick={clearFilters} className="inline-flex min-h-11 items-center gap-1.5 text-sm text-ink underline decoration-ink/30 underline-offset-4 hover:text-teal-text">
              <X size={14} aria-hidden="true" /> Clear filters
            </button>
          )}
        </div>

        {filtered.length ? (
          <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((provider) => (
              <li key={provider.slug}>
                <ProviderCard provider={provider} />
              </li>
            ))}
          </ul>
        ) : (
          <div className="rounded-2xl bg-cloud px-6 py-14 text-center">
            <p className="font-serif text-[22px]">No providers match those filters</p>
            <p className="mt-2 text-[15px] text-ink/70">Try another clinic, or call any Zomak clinic and the team can help.</p>
            <button type="button" onClick={clearFilters} className="mt-5 inline-flex min-h-11 items-center rounded-full bg-ink px-5 text-sm text-white hover:bg-teal hover:text-ink-dark">
              Show all providers
            </button>
          </div>
        )}
      </div>
    </section>
  )
}

function ProviderCard({ provider }: { provider: Provider }) {
  const initials = provider.name.split(' ').slice(1).map((part) => part[0]).join('')

  return (
    <Link href={`/doctors/${provider.slug}`} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-ink/10 bg-white text-ink no-underline transition-shadow duration-300 hover:shadow-[0_18px_50px_rgba(16,42,50,0.10)]">
      <div className="relative aspect-[4/5] overflow-hidden bg-cloud">
        {provider.image ? (
          <img src={provider.image} alt={provider.name} loading="lazy" className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]" />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-mint font-serif text-4xl text-teal-text" aria-label={`${provider.name} photo forthcoming`}>
            {initials}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-[13px] font-medium text-teal-text">{provider.role}</p>
        <h2 className="mt-1 font-serif text-[21px] font-normal leading-snug transition-colors group-hover:text-teal-text">{provider.name}</h2>
        {provider.credentials && (
          <p className="mt-1 line-clamp-1 text-[12.5px] text-ink/75" title={provider.credentials}>
            {provider.credentials}
          </p>
        )}
        {provider.status === 'Referral Required' && (
          <p className="mb-3 mt-3 self-start rounded-full bg-ink px-3 py-1 text-[13px] font-medium text-white">
            Referral required
          </p>
        )}

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-ink/10 pt-4 text-[14px]">
          <span className="flex min-w-0 items-start gap-1.5 text-ink/80">
            <MapPin size={14} className="mt-[3px] shrink-0 text-teal-text" aria-hidden="true" />
            {getDirectoryAffiliation(provider)}
          </span>
          <ArrowRight size={16} aria-hidden="true" className="shrink-0 text-ink/45 transition-all duration-300 group-hover:translate-x-1 group-hover:text-teal-text" />
        </div>
      </div>
    </Link>
  )
}

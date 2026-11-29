'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState, type Dispatch, type ReactNode, type SetStateAction } from 'react'
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react'

const clinicSelectorHref = '/locations#choose-clinic'

const serviceLinks = [
  ['Family Practice', '/services/family-practice'],
  ["Women's Health", '/services/womens-health'], ["Men's Health", '/services/mens-health'],
  ['Pediatric Care', '/services/pediatric-care'], ['Internal Medicine', '/services/internal-medicine'],
  ['Medical Aesthetics', '/services/aesthetics'], ['Zomak Home Care', '/services/zomak-home-care']
] as const
const immigrationLinks = [
  ['Canadian IRCC Medicals', '/immigration-medical-exam-calgary'],
  ['IRCC Panel Physician', '/ircc-panel-physician-calgary'],
  ['International Visa Medicals', '/visa-medical-calgary']
] as const
const resourceLinks = [
  ['Articles', '/blog'],
  ['Driver’s medical exams', '/services/details/drivers-medical'],
  ['About Zomak', '/about']
] as const
type MenuName = 'locations' | 'services' | 'immigration' | 'resources'
type DropdownProps = {
  label: string
  name: MenuName
  openMenu: MenuName | null
  setOpenMenu: Dispatch<SetStateAction<MenuName | null>>
  links: readonly (readonly [string, string])[]
}

export default function Navbar({ clinics, homeBanner }: { clinics: { shortName: string; slug: string }[]; homeBanner: ReactNode }) {
  const pathname = usePathname()
  const isHome = pathname === '/'
  const headerRef = useRef<HTMLElement>(null)
  const mobileToggleRef = useRef<HTMLButtonElement>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileMenuOffset, setMobileMenuOffset] = useState(0)
  const [openMenu, setOpenMenu] = useState<MenuName | null>(null)
  const locationLinks = [
    ...clinics.map(({ shortName, slug }) => [shortName, `/locations/${slug}`] as const),
    ['View all locations', clinicSelectorHref]
  ] as const
  const navigation = [
    { label: 'Find a Clinic', name: 'locations', links: locationLinks },
    { label: 'Services', name: 'services', links: serviceLinks },
    { label: 'Doctors', href: '/doctors' },
    { label: 'Immigration and Visa Medicals', name: 'immigration', links: immigrationLinks },
    { label: 'Patient Resources', name: 'resources', links: resourceLinks }
  ] as const
  useEffect(() => { setMobileOpen(false); setOpenMenu(null) }, [pathname])
  useEffect(() => {
    if (!mobileOpen) return
    const root = document.documentElement
    const previous = root.style.overflowY
    const updateMenuOffset = () => setMobileMenuOffset(headerRef.current?.getBoundingClientRect().bottom ?? 64)
    root.style.overflowY = 'hidden'
    window.addEventListener('resize', updateMenuOffset)
    return () => {
      root.style.overflowY = previous
      window.removeEventListener('resize', updateMenuOffset)
    }
  }, [mobileOpen])

  const closeMenus = () => {
    setMobileOpen(false)
    setOpenMenu(null)
  }

  const toggleMobileMenu = () => {
    if (mobileOpen) {
      closeMenus()
      return
    }
    setMobileMenuOffset(headerRef.current?.getBoundingClientRect().bottom ?? 64)
    setMobileOpen(true)
  }

  return <>
    {isHome && homeBanner}
    <header
      ref={headerRef}
      className={`${isHome ? 'sticky' : 'fixed inset-x-0'} top-0 z-[80] bg-white/95 backdrop-blur-md`}
      onBlur={(event) => {
        if (mobileOpen && !event.currentTarget.contains(event.relatedTarget)) closeMenus()
      }}
      onKeyDown={(event) => {
        if (!mobileOpen || event.key !== 'Escape') return
        closeMenus()
        mobileToggleRef.current?.focus()
      }}
    >
      <nav aria-label="Main navigation" className="mx-auto flex h-16 w-full max-w-[1500px] shrink-0 items-center justify-between gap-4 px-5 sm:px-8 lg:px-10 xl:px-12">
        <Link href="/" onNavigate={closeMenus} aria-label="Zomak Medical home" className="flex shrink-0 items-center gap-2 text-[#333333] no-underline">
          <img src="/images/zomak-logo-transparent.png" alt="" className="size-10 object-contain" />
          <span className="text-[25px] font-bold" style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}>Zomak</span>
        </Link>
        <div className="hidden items-center gap-3 text-[13px] font-medium text-[#333333] xl:flex 2xl:gap-5 2xl:text-[14px]">
          {navigation.map((item) => 'links' in item ? (
            <Dropdown key={item.name} {...item} openMenu={openMenu} setOpenMenu={setOpenMenu} />
          ) : (
            <Link key={item.href} href={item.href} onNavigate={closeMenus} className="flex min-h-11 items-center whitespace-nowrap text-inherit no-underline hover:text-teal-text">{item.label}</Link>
          ))}
        </div>
        <Link href="/contact" onNavigate={closeMenus} className="hidden h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#333333] px-4 text-[13px] text-white no-underline transition hover:bg-teal hover:text-ink-dark xl:inline-flex"><ArrowUpRight size={15} aria-hidden="true" /> Contact</Link>
        <button ref={mobileToggleRef} type="button" aria-label={mobileOpen ? 'Close menu' : 'Open menu'} aria-expanded={mobileOpen} onClick={toggleMobileMenu} className="flex size-11 items-center justify-center text-[#333333] xl:hidden">{mobileOpen ? <X size={24} /> : <Menu size={24} />}</button>
      </nav>
      {mobileOpen && <nav aria-label="Mobile navigation" className="absolute inset-x-0 top-full overflow-y-auto border-t border-[#333333]/10 bg-white px-5 pb-10 pt-4 sm:px-10 xl:hidden" style={{ height: `calc(100dvh - ${mobileMenuOffset}px)` }}>
        <div className="mx-auto grid max-w-[720px] gap-1 text-[#333333]">
          {navigation.map((item) => 'links' in item ? (
            <MobileDropdown key={item.name} {...item} openMenu={openMenu} setOpenMenu={setOpenMenu} onNavigate={closeMenus} />
          ) : (
            <MobileLink key={item.href} href={item.href} onNavigate={closeMenus}>{item.label}</MobileLink>
          ))}
          <Link href="/contact" onNavigate={closeMenus} className="mt-3 inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#333333] px-5 text-[14px] text-white no-underline"><ArrowUpRight size={16} aria-hidden="true" /> Contact</Link>
        </div>
      </nav>}
    </header>
  </>
}

function Dropdown({ label, name, openMenu, setOpenMenu, links }: DropdownProps) {
  const open = openMenu === name
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const openDropdown = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    setOpenMenu(name)
  }
  const scheduleClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    closeTimer.current = setTimeout(() => setOpenMenu((current) => current === name ? null : current), 140)
  }

  useEffect(() => () => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
  }, [])

  return <div className="relative" onMouseEnter={openDropdown} onMouseLeave={scheduleClose} onBlur={(event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) scheduleClose()
  }} onKeyDown={(event) => {
    if (event.key !== 'Escape' || !open) return
    event.currentTarget.querySelector('button')?.focus()
    setOpenMenu(null)
  }}>
    <button type="button" aria-expanded={open} onClick={() => setOpenMenu(open ? null : name)} className={name === 'locations'
      ? `flex min-h-11 items-center gap-1 whitespace-nowrap rounded-full px-3.5 transition-colors hover:bg-teal hover:text-ink-dark ${open ? 'bg-teal text-ink-dark' : ''}`
      : 'flex min-h-11 items-center gap-1 whitespace-nowrap transition hover:text-teal-text'}>{label}<ChevronDown size={14} className={`transition ${open ? 'rotate-180' : ''}`} aria-hidden="true" /></button>
    <div className={`absolute left-1/2 top-full z-[90] w-[260px] -translate-x-1/2 pt-2 transition duration-150 ${open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-1 pointer-events-none opacity-0'}`}><div className="rounded-xl border border-ink/10 bg-white p-1.5 shadow-lg">{links.map(([text, href]) => <Link key={href} href={href} onNavigate={() => setOpenMenu(null)} className="flex min-h-11 items-center rounded-lg px-3.5 text-[13px] text-ink no-underline hover:bg-cloud focus-visible:bg-cloud">{text}</Link>)}</div></div>
  </div>
}
function MobileLink({ href, onNavigate, children }: { href: string; onNavigate: () => void; children: ReactNode }) {
  return <Link href={href} onNavigate={onNavigate} className="flex min-h-11 items-center rounded-lg px-3 py-3 text-[15px] text-ink no-underline hover:bg-mint">{children}</Link>
}

function MobileDropdown({ label, name, openMenu, setOpenMenu, links, onNavigate }: DropdownProps & { onNavigate: () => void }) {
  const open = openMenu === name
  return <><button type="button" aria-expanded={open} onClick={() => setOpenMenu(open ? null : name)} className="flex min-h-11 items-center justify-between rounded-lg px-3 py-3 text-left text-[15px] hover:bg-mint">{label}<ChevronDown size={17} className={`transition ${open ? 'rotate-180' : ''}`} aria-hidden="true" /></button>{open && <div className="grid gap-1 rounded-xl bg-cloud p-3">{links.map(([text, href]) => <MobileLink key={href} href={href} onNavigate={onNavigate}>{text}</MobileLink>)}</div>}</>
}

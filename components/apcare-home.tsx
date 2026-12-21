'use client'

import Image from 'next/image'
import { useMemo, useState } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronDown, Clock3, MapPin, Menu, MessageCircle, Search, ShieldCheck, Smartphone, Wrench, X } from 'lucide-react'

type Location = { id: string; name: string; area: string; phone: string; address: string; mapsUrl: string }

const services = [
  { icon: Smartphone, title: 'iPhone repair', detail: 'Screen, battery, camera and charging issues.' },
  { icon: Wrench, title: 'Mac & iPad service', detail: 'Diagnostics and repair support for Apple devices.' },
  { icon: ShieldCheck, title: 'Genuine care', detail: 'Thoughtful device care from experienced technicians.' },
]
const categories = ['iPhone', 'iPad', 'Mac', 'Apple Watch', 'Accessories']

export function ApCareHome({ locations }: { locations: Location[] }) {
  const [query, setQuery] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)
  const filteredLocations = useMemo(() => {
    const needle = query.trim().toLowerCase()
    if (!needle) return locations
    return locations.filter((location) => `${location.name} ${location.area} ${location.address}`.toLowerCase().includes(needle))
  }, [locations, query])

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="announcement"><span className="status-dot" /> Apple device care, closer to home <a href="#locations">Find your nearest branch <ArrowRight size={14} /></a></div>
      <header className="site-header">
        <a href="#home" className="brand" aria-label="ApCare home"><Image src="/apcare-logo.png" alt="ApCare logo" width={56} height={56} priority /><span>ApCare<sup>®</sup></span></a>
        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
          <a href="#devices" onClick={() => setMenuOpen(false)}>Devices</a><a href="#services" onClick={() => setMenuOpen(false)}>Services</a><a href="#locations" onClick={() => setMenuOpen(false)}>Our locations</a><a href="#about" onClick={() => setMenuOpen(false)}>About ApCare</a>
        </nav>
        <a className="header-cta" href="#locations">Book a visit <ArrowUpRight size={16} /></a>
        <button className="menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      </header>

      <section id="home" className="hero">
        <div className="hero-image" role="img" aria-label="ApCare storefront service banner" />
        <div className="hero-content">
          <div className="eyebrow"><span /> YOUR APPLE, OUR CARE</div>
          <h1>Apple care.<br /><span>Made personal.</span></h1>
          <p>From a cracked screen to a new device, find the right help and Apple essentials at your neighbourhood ApCare.</p>
          <div className="hero-actions"><a className="button-primary" href="#locations">Find a service centre <ArrowRight size={17} /></a><a className="button-quiet" href="#services">Explore our services <ArrowDown size={16} /></a></div>
          <div className="hero-proof"><span><Check size={15} /> 13 Hyderabad locations</span><span><Check size={15} /> Apple device specialists</span></div>
        </div>
        <div className="hero-index"><span>01</span><i /> CARE THAT COMES CLOSER</div>
      </section>

      <section className="device-strip" id="devices"><div><p className="eyebrow">THE APPLE ECOSYSTEM</p><h2>One place for all<br />your Apple essentials.</h2></div><div className="device-list">{categories.map((item, index) => <a href="#services" key={item}><span className="device-number">0{index + 1}</span>{item}<ArrowUpRight size={16} /></a>)}</div></section>

      <section id="services" className="services-section section-wrap">
        <div className="section-heading"><div><p className="eyebrow">SUPPORT THAT STAYS WITH YOU</p><h2>Here for every<br /><span>chapter of your device.</span></h2></div><p>Whether it needs a careful repair or you&apos;re ready for something new, our teams are here to help you make the most of your Apple devices.</p></div>
        <div className="service-grid">{services.map(({ icon: Icon, title, detail }, index) => <article className="service-card" key={title}><div className="service-top"><span>0{index + 1} / 03</span><Icon size={22} strokeWidth={1.5} /></div><h3>{title}</h3><p>{detail}</p><a href="#locations" aria-label={`Find a branch for ${title}`}>Find support <ArrowUpRight size={16} /></a></article>)}</div>
        <p className="service-note">Repair options and parts availability may vary by branch and device. Contact your preferred location to confirm service before visiting.</p>
      </section>

      <section id="about" className="about-section"><div className="about-mark"><Image src="/apcare-logo.png" alt="" width={92} height={92} /></div><div><p className="eyebrow">A LITTLE CLOSER TO CARE</p><h2>Local expertise.<br />A more personal touch.</h2></div><p>ApCare brings Apple-focused products and service support within reach across Hyderabad. With branches across the city, getting help for your devices can fit into your day.</p><a href="#locations" className="text-link">Meet us nearby <ArrowRight size={17} /></a></section>

      <section className="locations-section section-wrap" id="locations"><div className="location-heading"><div><p className="eyebrow">13 DOORS. ONE CITY.</p><h2>Find your<br /><span>nearest ApCare.</span></h2></div><p>Choose a branch to call or get directions. We recommend checking availability before you visit.</p></div>
        <div className="location-tools"><label className="search-box"><Search size={18} /><span className="sr-only">Search branches by area</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by area or branch" /></label><span className="location-count">{filteredLocations.length} {filteredLocations.length === 1 ? 'branch' : 'branches'} in Hyderabad</span></div>
        {filteredLocations.length ? <div className="location-grid">{filteredLocations.map((location) => <article className="location-card" key={location.id}><div className="location-card-top"><span className="location-pin"><MapPin size={16} /></span><span className="location-area">{location.area}</span><a href={location.mapsUrl} target="_blank" rel="noreferrer" aria-label={`Directions to ${location.name}`}><ArrowUpRight size={17} /></a></div><h3>{location.name}</h3><p>{location.address}</p><div className="location-actions"><a href={`tel:${location.phone.replace(/[^+\d]/g, '')}`}><span>Call branch</span><strong>{location.phone}</strong></a><a className="directions-link" href={location.mapsUrl} target="_blank" rel="noreferrer">Directions <ArrowRight size={15} /></a></div></article>)}</div> : <div className="empty-state">No branches match that search. Try a nearby area name.</div>}
      </section>
      <section className="visit-banner"><div><p className="eyebrow">WE&apos;RE AROUND THE CORNER</p><h2>Good care starts<br />with a conversation.</h2></div><a className="button-primary" href="#locations">Choose a branch <ArrowRight size={17} /></a></section>
      <footer className="site-footer"><a href="#home" className="footer-brand"><Image src="/apcare-logo.png" alt="ApCare logo" width={38} height={38} /> ApCare<sup>®</sup></a><p>Apple device care & essentials in Hyderabad.</p><a href="https://wa.me/919989994118" target="_blank" rel="noreferrer" className="whatsapp-link"><MessageCircle size={16} /> WhatsApp Madhapur</a><div className="footer-bottom"><span>© {new Date().getFullYear()} ApCare. All rights reserved.</span><a href="#home">Back to top <ArrowDown size={13} className="up-arrow" /></a></div></footer>
      <a className="mobile-contact" href="tel:+919989994118"><Clock3 size={15} /> Call a branch</a>
    </main>
  )
}

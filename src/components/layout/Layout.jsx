import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { Menu, X, Mountain, Phone, Mail, MapPin, Instagram, Facebook, Youtube, MessageCircle, ArrowRight } from 'lucide-react';
import { useCompany } from '../../hooks/useCompany';
import { waLink } from '../../utils/format';

const seasons = ['autumn', 'monsoon', 'spring', 'summer', 'winter'];
const cap = (s) => s[0].toUpperCase() + s.slice(1);
const link = ({ isActive }) => `relative text-sm font-semibold transition-colors ${isActive ? 'text-forest-900 after:absolute after:-bottom-2 after:left-0 after:h-0.5 after:w-full after:rounded-full after:bg-accent-500' : 'text-stone-600 hover:text-forest-800'}`;

export default function Layout() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const c = useCompany() || {};
  const name = c.company_name || 'Joyhimalaya';
  const s = c.social_links || {};
  useEffect(() => { setOpen(false); window.scrollTo(0, 0); }, [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const Brand = () => (
    <Link to="/" className="group flex items-center gap-2.5" aria-label={`${name} home`}>
      <span className="grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-xl bg-gradient-to-br from-forest-700 to-forest-950 text-accent-300 shadow-sm ring-1 ring-forest-900/10 transition group-hover:from-forest-600 group-hover:to-forest-900">
        {c.logo_url ? <img src={c.logo_url} alt="" className="h-full w-full object-cover" height="40" width="40" /> : <Mountain size={20} />}
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-lg font-extrabold tracking-tight text-forest-950">{name}</span>
        <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-stone-500">Himalayan treks</span>
      </span>
    </Link>
  );
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-3 focus:text-forest-900 focus:shadow-lg">Skip to content</a>
      <div className="hidden border-b border-white/5 bg-forest-950 text-forest-100 md:block">
        <div className="wrap flex min-h-9 items-center justify-between gap-4 py-2 text-xs">
          <p className="flex items-center gap-2 text-forest-200/90">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent-400" aria-hidden="true" />
            Guided Himalayan treks <span className="text-forest-300/50">•</span> Safe planning <span className="text-forest-300/50">•</span> Real support on WhatsApp
          </p>
          <div className="flex items-center gap-4">
            {c.phone && <a href={`tel:${c.phone}`} className="inline-flex items-center gap-1.5 transition hover:text-accent-300"><Phone size={13} />{c.phone}</a>}
            {c.email && <a href={`mailto:${c.email}`} className="inline-flex items-center gap-1.5 transition hover:text-accent-300"><Mail size={13} />{c.email}</a>}
            <span className="h-3 w-px bg-white/15" aria-hidden="true" />
            <Link to="/contact" className="font-semibold text-accent-300 transition hover:text-accent-200">Contact us</Link>
          </div>
        </div>
      </div>
      <header className={`sticky top-0 z-40 border-b transition-all duration-300 ${scrolled ? 'border-stone-200/80 bg-white/90 shadow-[0_4px_24px_-12px_rgba(18,47,37,0.25)] backdrop-blur-md' : 'border-transparent bg-snow/85 backdrop-blur'}`}>
        <div className="wrap flex h-[4.5rem] items-center justify-between gap-4">
          <Brand />
          <nav className="hidden items-center gap-8 lg:flex" aria-label="Main">
            <NavLink to="/" end className={link}>Home</NavLink>
            <div className="group relative">
              <NavLink to="/treks" end className={link}>Treks</NavLink>
              <div className="invisible absolute left-1/2 top-full w-60 -translate-x-1/2 pt-4 opacity-0 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                <div className="rounded-xl border border-stone-200/80 bg-white p-2 shadow-soft">
                  <Link to="/treks?upcoming=1" className="flex items-center justify-between rounded-lg px-3 py-2 text-sm font-semibold text-forest-800 hover:bg-sand-50">Upcoming treks <ArrowRight size={14} /></Link>
                  <Link to="/treks" className="block rounded-lg px-3 py-2 text-sm font-semibold text-forest-800 hover:bg-sand-50">All treks</Link>
                  <div className="my-1 border-t border-stone-100" />
                  <p className="px-3 pb-1 pt-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-stone-400">By season</p>
                  {seasons.map((x) => <Link key={x} to={`/treks/season/${x}`} className="block rounded-lg px-3 py-2 text-sm text-stone-600 hover:bg-sand-50 hover:text-forest-800">{cap(x)} treks</Link>)}
                </div>
              </div>
            </div>
            <NavLink to="/about" className={link}>About</NavLink>
            <NavLink to="/contact" className={link}>Contact</NavLink>
          </nav>
          <div className="hidden items-center gap-2 lg:flex">
            {c.phone && <a href={`tel:${c.phone}`} aria-label={`Call ${c.phone}`} className="grid h-10 w-10 place-items-center rounded-lg border border-stone-200 text-forest-700 transition hover:border-forest-200 hover:bg-forest-50"><Phone size={16} /></a>}
            <Link to="/treks?upcoming=1" className="btn-primary !py-2.5">Plan your trek <ArrowRight size={15} /></Link>
          </div>
          <button className="grid h-10 w-10 place-items-center rounded-lg text-forest-900 transition hover:bg-stone-100 lg:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open} aria-controls="mobile-nav">{open ? <X /> : <Menu />}</button>
        </div>
        {open && (
          <nav id="mobile-nav" className="max-h-[calc(100vh-4.5rem)] overflow-y-auto border-t border-stone-200/80 bg-white/95 backdrop-blur lg:hidden" aria-label="Mobile">
            <div className="wrap flex flex-col gap-1 py-3">
              {[['/', 'Home'], ['/treks?upcoming=1', 'Upcoming treks'], ['/treks', 'All treks'], ['/about', 'About'], ['/contact', 'Contact']].map(([to, l]) => <Link key={to} to={to} className="rounded-lg px-3 py-2.5 text-sm font-semibold text-stone-700 hover:bg-sand-50 hover:text-forest-800">{l}</Link>)}
              <p className="px-3 pb-1 pt-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-stone-400">By season</p>
              <div className="grid grid-cols-2 gap-1">
                {seasons.map((x) => <Link key={x} to={`/treks/season/${x}`} className="rounded-lg px-3 py-2 text-sm text-stone-600 hover:bg-sand-50 hover:text-forest-800">{cap(x)}</Link>)}
              </div>
              <div className="mt-3 flex flex-col gap-2 border-t border-stone-100 pt-3">
                {c.phone && <a href={`tel:${c.phone}`} className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold text-forest-800 hover:bg-forest-50"><Phone size={16} />{c.phone}</a>}
                {c.whatsapp && <a className="btn-primary" href={waLink(c.whatsapp, `Hi ${name}, I want to enquire about a trek.`)} target="_blank" rel="noopener noreferrer"><MessageCircle size={16} />WhatsApp enquiry</a>}
              </div>
            </div>
          </nav>
        )}
      </header>
      <main id="main"><Outlet /></main>
      <footer className="mt-24 bg-forest-950 text-forest-100">
        <div className="wrap grid gap-10 py-14 md:grid-cols-4">
          <div className="md:col-span-1">
            <p className="font-display text-xl font-extrabold text-white">{name}</p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-forest-200/90">{c.description || 'Guided Himalayan treks for every season.'}</p>
            <div className="mt-5 flex gap-3">
              {s.instagram && <a href={s.instagram} aria-label="Instagram" target="_blank" rel="noopener noreferrer" className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-forest-100 transition hover:bg-white/20 hover:text-white"><Instagram size={17} /></a>}
              {s.facebook && <a href={s.facebook} aria-label="Facebook" target="_blank" rel="noopener noreferrer" className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-forest-100 transition hover:bg-white/20 hover:text-white"><Facebook size={17} /></a>}
              {s.youtube && <a href={s.youtube} aria-label="YouTube" target="_blank" rel="noopener noreferrer" className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-forest-100 transition hover:bg-white/20 hover:text-white"><Youtube size={17} /></a>}
            </div>
          </div>
          <div><p className="mb-3 font-semibold text-white">Seasons</p><ul className="space-y-2.5 text-sm">{seasons.map((x) => <li key={x}><Link to={`/treks/season/${x}`} className="text-forest-100/85 transition hover:text-accent-300">{cap(x)} treks</Link></li>)}</ul></div>
          <div><p className="mb-3 font-semibold text-white">Company</p><ul className="space-y-2.5 text-sm">
            <li><Link to="/about" className="text-forest-100/85 transition hover:text-accent-300">About us</Link></li><li><Link to="/contact" className="text-forest-100/85 transition hover:text-accent-300">Contact</Link></li>
            <li><Link to="/privacy-policy" className="text-forest-100/85 transition hover:text-accent-300">Privacy policy</Link></li><li><Link to="/terms" className="text-forest-100/85 transition hover:text-accent-300">Terms and conditions</Link></li>
            <li><Link to="/cancellation-policy" className="text-forest-100/85 transition hover:text-accent-300">Cancellation and refunds</Link></li></ul></div>
          <div><p className="mb-3 font-semibold text-white">Contact</p><ul className="space-y-3 text-sm">
            {c.address && <li className="flex gap-2.5 text-forest-100/85"><MapPin size={16} className="mt-0.5 shrink-0 text-accent-300" />{c.address}</li>}
            {c.phone && <li className="flex gap-2.5"><Phone size={16} className="mt-0.5 text-accent-300" /><a href={`tel:${c.phone}`} className="text-forest-100/85 transition hover:text-accent-300">{c.phone}</a></li>}
            {c.email && <li className="flex gap-2.5"><Mail size={16} className="mt-0.5 text-accent-300" /><a href={`mailto:${c.email}`} className="text-forest-100/85 transition hover:text-accent-300">{c.email}</a></li>}</ul></div>
        </div>
        <div className="border-t border-white/10"><p className="wrap py-5 text-center text-xs text-forest-200/70">© {new Date().getFullYear()} {name}. All rights reserved.</p></div>
      </footer>
      {c.whatsapp && <a href={waLink(c.whatsapp, `Hi ${name}, I want to enquire about a trek.`)} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className="fixed bottom-5 left-5 z-40 grid h-12 w-12 place-items-center rounded-full bg-[#25D366] text-white shadow-lg ring-4 ring-white/80 transition hover:scale-105"><MessageCircle /></a>}
    </>
  );
}

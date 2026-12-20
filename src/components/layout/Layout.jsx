import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { Menu, X, Mountain, Phone, Mail, MapPin, Instagram, Facebook, Youtube, MessageCircle } from 'lucide-react';
import { useCompany } from '../../hooks/useCompany';
import { waLink } from '../../utils/format';

const seasons = ['autumn', 'monsoon', 'spring', 'summer', 'winter'];
const cap = (s) => s[0].toUpperCase() + s.slice(1);
const link = ({ isActive }) => `text-sm font-semibold transition-colors hover:text-forest-700 ${isActive ? 'text-forest-700' : 'text-stone-700'}`;

export default function Layout() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const c = useCompany() || {};
  const name = c.company_name || 'Joyhimalaya';
  const s = c.social_links || {};
  useEffect(() => { setOpen(false); window.scrollTo(0, 0); }, [pathname]);
  const Brand = () => (
    <Link to="/" className="flex items-center gap-2 font-display text-xl font-extrabold text-forest-800" aria-label={`${name} home`}>
      {c.logo_url ? <img src={c.logo_url} alt={name} className="h-9 w-auto" height="36" /> : <Mountain className="text-forest-600" />}{name}
    </Link>
  );
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-3 focus:text-forest-900 focus:shadow-lg">Skip to content</a>
      <header className="sticky top-0 z-40 border-b border-stone-200/80 bg-snow/95 backdrop-blur supports-[backdrop-filter]:bg-snow/85">
        <div className="wrap flex h-[4.25rem] items-center justify-between">
          <Brand />
          <nav className="hidden items-center gap-7 md:flex" aria-label="Main">
            <NavLink to="/" end className={link}>Home</NavLink>
            <div className="group relative">
              <NavLink to="/treks" end className={link}>Treks</NavLink>
              <div className="invisible absolute left-0 top-full w-52 rounded-xl bg-white p-2 opacity-0 shadow-soft ring-1 ring-stone-200 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                {seasons.map((x) => <Link key={x} to={`/treks/season/${x}`} className="block rounded-lg px-3 py-2 text-sm text-stone-700 hover:bg-sand-50 hover:text-forest-800">{cap(x)} treks</Link>)}
              </div>
            </div>
            <NavLink to="/about" className={link}>About</NavLink>
            <NavLink to="/contact" className={link}>Contact</NavLink>
            {c.whatsapp && <a className="btn-primary !py-2.5" href={waLink(c.whatsapp, `Hi ${name}, I want to enquire about a trek.`)} target="_blank" rel="noopener noreferrer"><MessageCircle size={16} />WhatsApp</a>}
          </nav>
          <button className="grid h-10 w-10 place-items-center rounded-lg text-forest-900 hover:bg-stone-100 md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>{open ? <X /> : <Menu />}</button>
        </div>
        {open && (
          <nav className="wrap flex flex-col gap-1 border-t border-stone-200/80 pb-4 pt-2 md:hidden" aria-label="Mobile">
            {[['/', 'Home'], ['/treks', 'All treks'], ...seasons.map((x) => [`/treks/season/${x}`, `${cap(x)} treks`]), ['/about', 'About'], ['/contact', 'Contact']].map(([to, l]) => <Link key={to} to={to} className="rounded-lg px-3 py-2.5 text-sm font-semibold text-stone-700 hover:bg-sand-50 hover:text-forest-800">{l}</Link>)}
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
      {c.whatsapp && <a href={waLink(c.whatsapp, `Hi ${name}, I want to enquire about a trek.`)} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className="fixed bottom-5 left-5 z-40 grid h-13 w-13 place-items-center rounded-full bg-[#25D366] text-white shadow-lg ring-4 ring-white/80 transition hover:scale-105"><MessageCircle /></a>}
    </>
  );
}

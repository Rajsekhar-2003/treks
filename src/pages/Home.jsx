import { Link } from 'react-router-dom';
import { ArrowRight, Compass, ShieldCheck, Users, HeartHandshake, MessageCircle, CalendarCheck, MapPinned, Backpack, PhoneCall, Star, ChevronDown } from 'lucide-react';
import { useEffect, useState } from 'react';
import Seo, { SITE } from '../components/common/Seo';
import TrekCard from '../components/trek/TrekCard';
import { CardSkeleton, Empty, ErrorBox } from '../components/common/ui';
import { useAsync } from '../hooks/useAsync';
import { useCompany } from '../hooks/useCompany';
import { trekService } from '../services/trekService';
import { waLink } from '../utils/format';

const why = [
  [Compass, 'Local route knowledge', 'Our trek leaders know the trails, weather windows, water points and campsites across every season.'],
  [ShieldCheck, 'Safety comes first', 'Trained guides, first-aid support, clear briefings and sensible turn-around decisions on every departure.'],
  [Users, 'Small, friendly groups', 'Limited batch sizes mean better pace, more support, and a calmer experience on the trail.'],
  [HeartHandshake, 'Clear, fair pricing', 'Inclusions, exclusions and trek details are shared upfront so you can book with confidence.'],
];

const steps = [
  [CalendarCheck, 'Pick your trek', 'Browse by season, difficulty or destination and open the full trek plan with dates, price and inclusions.'],
  [PhoneCall, 'Reserve your seat', 'Send an enquiry or WhatsApp us. We confirm availability, answer questions and help you choose the right batch.'],
  [Backpack, 'Get ready & trek', 'We guide you on packing, fitness and reporting time. Then you show up ready for the mountains.'],
];

const testimonials = [
  { name: 'A happy trekker', text: 'The itinerary was clear, the team was supportive, and the whole experience felt well organised from start to finish.', route: 'Himalayan trek' },
  { name: 'First-time trekker', text: 'I was nervous before booking, but the guidance on fitness and packing made it easy. The trail experience was unforgettable.', route: 'Beginner-friendly route' },
  { name: 'Group traveller', text: 'Great communication on WhatsApp, transparent pricing, and a friendly group. Would definitely recommend for a safe mountain trip.', route: 'Group departure' },
];

const faqs = [
  ['Which trek is best for beginners?', 'Easy to moderate treks with shorter walking days are best for first-timers. Tell us your fitness level and available dates, and we’ll suggest the right route.'],
  ['How do I book a trek?', 'Open any trek page, check the details, and submit the booking form or message us on WhatsApp. We’ll confirm seat availability and next steps.'],
  ['What is included in the trek price?', 'Each trek page lists inclusions and exclusions clearly. Common inclusions are accommodation, meals as per itinerary, guides and permits where applicable.'],
  ['Is it safe to trek with Joyhimalaya?', 'Safety is our priority. We plan routes around conditions, brief trekkers before departure, and our leaders make cautious decisions on the trail.'],
];

function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-xl bg-white ring-1 ring-stone-200/80">
      <button onClick={() => setOpen(!open)} className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left">
        <span className="font-semibold text-forest-950">{q}</span>
        <ChevronDown size={18} className={`shrink-0 text-forest-600 transition ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && <p className="px-5 pb-5 text-sm leading-relaxed text-stone-600">{a}</p>}
    </div>
  );
}

export default function Home() {
  const c = useCompany() || {};
  const heroSlides = [
    { src: '/treck.png', alt: 'Himalayan trekking landscape', pos: 'object-center' },
    { src: '/beach.jpg', alt: 'Tropical beach sunset', pos: 'object-center' },
  ];
  const [slide, setSlide] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setSlide((s) => (s + 1) % heroSlides.length), 4500);
    return () => clearInterval(id);
  }, [heroSlides.length]);
  const upcoming = useAsync(() => trekService.list({ upcoming: true, pageSize: 6 }), []);
  const featured = useAsync(() => trekService.list({ upcoming: true, featured: true, pageSize: 3 }), []);
  const cats = useAsync(() => trekService.categories(), []);
  const dests = [...new Map((upcoming.data?.rows || []).map((t) => [t.destination, t])).values()].slice(0, 4);
  const name = c.company_name || 'Joyhimalaya';
  const jsonLd = { '@context': 'https://schema.org', '@type': 'TravelAgency', name, url: SITE, logo: c.logo_url, description: c.description,
    telephone: c.phone, email: c.email, address: c.address, sameAs: Object.values(c.social_links || {}).filter(Boolean) };
  return (
    <>
      <Seo description={`${name} runs guided Himalayan treks in autumn, monsoon, spring, summer and winter. See upcoming dates, prices and book your seat.`} jsonLd={jsonLd} />

      <section className="relative overflow-hidden bg-forest-950 text-white">
        <div className="absolute inset-0">
          {heroSlides.map((s, i) => (
            <img
              key={s.src}
              src={s.src}
              alt=""
              aria-hidden="true"
              className={`absolute inset-0 h-full w-full object-cover ${s.pos} transition-opacity duration-1000 ease-in-out ${i === slide ? 'opacity-100' : 'opacity-0'}`}
              fetchPriority={i === 0 ? 'high' : 'auto'}
              decoding="async"
            />
          ))}
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-forest-950/88 via-forest-950/68 to-forest-900/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-950/75 via-forest-950/20 to-forest-950/30" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(245,158,58,0.18),transparent_40%)]" />
        <div className="wrap relative grid gap-10 py-20 lg:grid-cols-[1.1fr_.9fr] lg:items-end lg:py-28">
          <div>
            <p className="eyebrow text-accent-300">Trusted guided Himalayan treks</p>
            <h1 className="mt-4 max-w-3xl text-4xl font-extrabold leading-[1.05] text-white sm:text-6xl">
              Find your next trail.
              <span className="block text-accent-300">Trek with confidence.</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-forest-100/90">
              Real departures, clear pricing and local guidance for every season. Explore upcoming Himalayan treks, see what’s included, and book your seat with {name}.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/treks?upcoming=1" className="btn-accent">See upcoming treks <ArrowRight size={16} /></Link>
              {c.whatsapp && <a className="btn border border-white/25 bg-white/10 text-white backdrop-blur-sm hover:bg-white/15" href={waLink(c.whatsapp, `Hi ${name}, I want to book a trek.`)} target="_blank" rel="noopener noreferrer"><MessageCircle size={16} />Chat on WhatsApp</a>}
            </div>
            <div className="mt-8 flex items-center gap-2" aria-label="Hero slides">
              {heroSlides.map((s, i) => (
                <button key={s.src} type="button" aria-label={`Show slide ${i + 1}`} onClick={() => setSlide(i)} className={`h-2.5 rounded-full transition-all ${i === slide ? 'w-8 bg-accent-400' : 'w-2.5 bg-white/45 hover:bg-white/70'}`} />
              ))}
              <span className="ml-2 text-xs text-forest-100/75">{slide === 0 ? 'Trek' : 'Beach'} view</span>
            </div>
            <div className="mt-10 grid max-w-xl grid-cols-2 gap-4 sm:grid-cols-4">
              {[['Seasonal', 'trek departures'], ['Local', 'trail guidance'], ['Clear', 'pricing & inclusions'], ['Real', 'WhatsApp support']].map(([a, b]) => (
                <div key={b} className="glass-card-soft px-4 py-3">
                  <p className="text-lg font-extrabold text-white">{a}</p>
                  <p className="mt-0.5 text-xs leading-snug text-forest-100/80">{b}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="hidden lg:block">
            <div className="glass-card p-6 sm:p-7">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent-300">Plan your trek</p>
              <h2 className="mt-3 text-2xl font-extrabold text-white">Choose a season, pick a departure.</h2>
              <p className="mt-3 text-sm leading-relaxed text-forest-100/85">From snow trails to blooming meadows, find a trek that matches your time, fitness and adventure style.</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {(cats.data?.length ? cats.data : [{slug:'winter',id:'w'},{slug:'spring',id:'s'},{slug:'summer',id:'su'},{slug:'monsoon',id:'m'},{slug:'autumn',id:'a'}]).map((k) => (
                  <Link key={k.id || k.slug} to={`/treks/season/${k.slug}`} className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-sm font-medium text-white transition hover:bg-white/15 hover:text-accent-200 capitalize">
                    {k.slug}
                  </Link>
                ))}
              </div>
              <div className="mt-6 grid gap-3 border-t border-white/15 pt-5 text-sm text-forest-50/90">
                <div className="flex items-center gap-3"><MapPinned size={16} className="text-accent-300" />Himalayan routes for every season</div>
                <div className="flex items-center gap-3"><ShieldCheck size={16} className="text-accent-300" />Safety-focused planning and guidance</div>
                <div className="flex items-center gap-3"><MessageCircle size={16} className="text-accent-300" />Quick help before you book</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-stone-200/80 bg-white">
        <div className="wrap grid gap-4 py-5 sm:grid-cols-2 lg:grid-cols-4">
          {[['Upcoming departures', 'See what’s open for booking', '/treks?upcoming=1'], ['Treks by season', 'Find the right month to go', '/treks'], ['Talk to us', 'Get trek suggestions on WhatsApp', c.whatsapp ? waLink(c.whatsapp, `Hi ${name}, suggest a trek for me.`) : '/contact'], ['Know before you go', 'Read inclusions, route & difficulty', '/about']].map(([t, d, to]) => {
            const ext = to.startsWith('http');
            const Cmp = ext ? 'a' : Link;
            return <Cmp key={t} {...(ext ? { href: to, target: '_blank', rel: 'noopener noreferrer' } : { to })} className="group flex items-center justify-between gap-3 rounded-xl px-3 py-3 transition hover:bg-sand-50">
              <div><p className="font-semibold text-forest-950">{t}</p><p className="text-sm text-stone-500">{d}</p></div>
              <ArrowRight size={16} className="shrink-0 text-forest-500 transition group-hover:translate-x-0.5 group-hover:text-accent-600" />
            </Cmp>;
          })}
        </div>
      </section>

      <section className="wrap py-20">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-forest-600">Plan your next climb</p>
            <h2 className="mt-2 text-3xl font-extrabold text-forest-950 sm:text-4xl">Upcoming treks</h2>
            <p className="mt-3 max-w-2xl text-stone-600">Open departures with dates, pricing and trek details. Pick a route that fits your season and fitness.</p>
          </div>
          <Link to="/treks?upcoming=1" className="inline-flex items-center gap-1 text-sm font-semibold text-forest-700 transition hover:text-accent-600">View all treks <ArrowRight size={15} /></Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {upcoming.loading ? <CardSkeleton /> : upcoming.error ? <ErrorBox error={upcoming.error} /> : upcoming.data.rows.length === 0
            ? <Empty title="No upcoming departures right now" text="New dates are added regularly. Message us on WhatsApp to be told first." />
            : upcoming.data.rows.map((t) => <TrekCard key={t.id} trek={t} />)}
        </div>
      </section>

      <section className="bg-sand-50 py-20">
        <div className="wrap">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-forest-600">How it works</p>
            <h2 className="mt-2 text-3xl font-extrabold text-forest-950 sm:text-4xl">Three simple steps to the trail</h2>
            <p className="mt-3 text-stone-600">Booking a trek should feel simple. Here’s how to go from browsing to the mountains.</p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {steps.map(([I, title, desc], i) => (
              <div key={title} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-stone-200/80">
                <div className="flex items-center justify-between gap-4">
                  <div className="grid h-12 w-12 place-items-center rounded-xl bg-forest-50 text-forest-700 ring-1 ring-forest-100"><I size={22} /></div>
                  <span className="font-display text-4xl font-extrabold text-sand-200">0{i + 1}</span>
                </div>
                <h3 className="mt-5 text-xl font-bold text-forest-950">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {featured.data?.rows.length > 0 && (
        <section className="wrap py-20">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-forest-600">Handpicked routes</p>
          <h2 className="mt-2 mb-8 text-3xl font-extrabold text-forest-950 sm:text-4xl">Featured treks</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{featured.data.rows.map((t) => <TrekCard key={t.id} trek={t} />)}</div>
        </section>
      )}

      <section className="bg-white py-20">
        <div className="wrap">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-forest-600">Choose your season</p>
          <h2 className="mt-2 mb-8 text-3xl font-extrabold text-forest-950 sm:text-4xl">Find a trek by season</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {(cats.data || []).map((k) => (
              <Link key={k.id} to={`/treks/season/${k.slug}`} className="group rounded-xl bg-sand-50 p-5 ring-1 ring-sand-200 transition duration-200 hover:-translate-y-0.5 hover:bg-white hover:shadow-soft">
                <p className="font-display text-lg font-bold capitalize text-forest-950 group-hover:text-forest-700">{k.slug}</p>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">{k.description}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-forest-700">Explore <ArrowRight size={14} className="transition group-hover:translate-x-0.5" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {dests.length > 0 && (
        <section className="wrap pb-20">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-forest-600">Where to go</p>
          <h2 className="mt-2 mb-8 text-3xl font-extrabold text-forest-950 sm:text-4xl">Popular destinations</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {dests.map((t) => (
              <Link key={t.destination} to={`/treks?q=${encodeURIComponent(t.destination)}`} className="group relative aspect-[3/4] overflow-hidden rounded-xl bg-forest-800 shadow-sm ring-1 ring-stone-200/20">
                {t.featured_image && <img src={t.featured_image} alt={`${t.destination} trekking`} loading="lazy" width="480" height="640" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />}
                <div className="absolute inset-0 bg-gradient-to-t from-forest-950/85 via-forest-950/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-300">Destination</p>
                  <p className="mt-1 font-display text-2xl font-bold text-white">{t.destination}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="relative overflow-hidden bg-forest-900 py-20 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(245,158,58,0.10),transparent_35%),radial-gradient(ellipse_at_bottom_right,rgba(138,195,166,0.12),transparent_35%)]" />
        <div className="wrap relative grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:items-start">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent-300">Why choose us</p>
            <h2 className="mt-2 text-3xl font-extrabold text-white sm:text-4xl">A trekking experience built on trust</h2>
            <p className="mt-4 max-w-lg leading-relaxed text-forest-100/85">We focus on the things that matter on a mountain: honest information, practical planning, and people who care about your safety and experience.</p>
            <div className="mt-8 glass-card p-5 sm:p-6">
              <p className="font-semibold text-white">Need help picking the right trek?</p>
              <p className="mt-1 text-sm leading-relaxed text-forest-100/80">Share your dates and fitness level — we’ll suggest a suitable route.</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Link to="/contact" className="btn-accent">Get suggestion</Link>
                {c.whatsapp && <a className="btn border border-white/20 bg-white/5 text-white hover:bg-white/10" href={waLink(c.whatsapp, `Hi ${name}, please suggest a trek for me.`)} target="_blank" rel="noopener noreferrer">WhatsApp</a>}
              </div>
            </div>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {why.map(([I, t, d]) => (
              <div key={t} className="glass-card-soft p-5">
                <div className="grid h-10 w-10 place-items-center rounded-lg bg-accent-500/15 text-accent-300 ring-1 ring-accent-300/20"><I size={20} /></div>
                <h3 className="mt-4 text-lg font-bold text-white">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-forest-100/85">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap py-20">
        <div className="grid gap-10 lg:grid-cols-[.85fr_1.15fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-forest-600">Trekkers’ experiences</p>
            <h2 className="mt-2 text-3xl font-extrabold text-forest-950 sm:text-4xl">Made for memorable mountain days</h2>
            <p className="mt-4 leading-relaxed text-stone-600">From first-time trekkers to seasoned hikers, people come to {name} for clear plans, supportive teams, and beautiful trails.</p>
            <div className="mt-6 flex items-center gap-2 text-accent-500">
              {[...Array(5)].map((_, i) => <Star key={i} size={18} fill="currentColor" />)}
              <span className="ml-2 text-sm font-semibold text-stone-600">Loved for support, planning & trail experience</span>
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {testimonials.map((t) => (
              <div key={t.name + t.route} className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-stone-200/80">
                <div className="flex gap-1 text-accent-500">{[...Array(5)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}</div>
                <p className="mt-4 text-sm leading-relaxed text-stone-700">“{t.text}”</p>
                <div className="mt-5 border-t border-stone-100 pt-4">
                  <p className="font-semibold text-forest-950">{t.name}</p>
                  <p className="text-xs text-stone-500">{t.route}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-sand-50 py-20">
        <div className="wrap grid gap-10 lg:grid-cols-[.9fr_1.1fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-forest-600">FAQs</p>
            <h2 className="mt-2 text-3xl font-extrabold text-forest-950 sm:text-4xl">Questions before you book?</h2>
            <p className="mt-4 leading-relaxed text-stone-600">Here are a few quick answers. For anything else, just send us a message.</p>
            <Link to="/contact" className="btn-primary mt-6">Contact us</Link>
          </div>
          <div className="space-y-3">
            {faqs.map(([q, a]) => <FaqItem key={q} q={q} a={a} />)}
          </div>
        </div>
      </section>

      <section className="wrap py-20">
        <div className="relative overflow-hidden rounded-3xl bg-forest-900 px-6 py-12 text-center text-white ring-1 ring-forest-800 sm:px-10">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(245,158,58,0.20),transparent_45%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.04),transparent_40%)]" />
          <div className="relative mx-auto max-w-3xl glass-card px-6 py-10 sm:px-10">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent-300">Ready when you are</p>
            <h2 className="mt-2 text-3xl font-extrabold text-white sm:text-4xl">Your next mountain story starts here</h2>
            <p className="mx-auto mt-3 max-w-xl text-forest-100/85">Check upcoming departures or message us for a trek recommendation based on your dates and fitness.</p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link to="/treks?upcoming=1" className="btn-accent">Browse upcoming treks</Link>
              {c.whatsapp && <a className="btn border border-white/25 bg-white/10 text-white hover:bg-white/15" href={waLink(c.whatsapp, `Hi ${name}, I want help choosing a trek.`)} target="_blank" rel="noopener noreferrer"><MessageCircle size={16} />WhatsApp us</a>}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

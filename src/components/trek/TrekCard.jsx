import { Link } from 'react-router-dom';
import { Calendar, Clock, MapPin, Mountain } from 'lucide-react';
import { inr, fmtDate, payable } from '../../utils/format';
export default function TrekCard({ trek: t }) {
  const price = payable(t);
  return (
    <Link to={`/treks/${t.slug}`} className="group flex flex-col overflow-hidden rounded-xl bg-white ring-1 ring-stone-200/80 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-soft">
      <div className="relative aspect-[4/3] overflow-hidden bg-sand-100">
        {t.featured_image
          ? <img src={t.featured_image} alt={`${t.title} trek in ${t.destination}`} width="640" height="480" loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
          : <div className="grid h-full place-items-center bg-gradient-to-br from-forest-50 to-sand-100 text-forest-300"><Mountain size={40} /></div>}
        {t.categories?.name && <span className="absolute left-3 top-3 rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-white shadow-sm border border-white/25 bg-[rgba(22,75,58,0.45)] backdrop-blur-md">{t.categories.name.replace('Upcoming ', '')}</span>}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-bold leading-snug text-forest-950 transition-colors group-hover:text-forest-700">{t.title}</h3>
        <p className="mt-1.5 flex items-center gap-1 text-sm text-stone-600"><MapPin size={14} className="text-forest-500" />{t.destination}</p>
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-sm text-stone-600">
          <span className="flex items-center gap-1.5"><Clock size={14} className="text-stone-400" />{t.duration_days}D/{t.duration_nights}N</span>
          <span className="flex items-center gap-1.5"><Calendar size={14} className="text-stone-400" />{fmtDate(t.start_date)}</span>
          <span className="capitalize">{t.difficulty}</span>
        </div>
        <div className="mt-auto flex items-end justify-between border-t border-stone-100 pt-5 mt-5">
          <div>
            {t.original_price > price && <span className="mr-2 text-sm text-stone-400 line-through">{inr(t.original_price)}</span>}
            <span className="text-xl font-bold text-forest-800">{inr(price)}</span><span className="text-xs text-stone-500"> /person</span>
          </div>
          <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${t.available_seats > 0 ? 'bg-forest-50 text-forest-700 ring-forest-100' : 'bg-red-50 text-red-600 ring-red-100'}`}>{t.available_seats > 0 ? `${t.available_seats} seats left` : 'Sold out'}</span>
        </div>
      </div>
    </Link>
  );
}

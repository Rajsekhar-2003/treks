import { useParams, Link } from 'react-router-dom';
import Seo from '../components/common/Seo';
import TrekList from '../components/trek/TrekList';
import { useAsync } from '../hooks/useAsync';
import { trekService } from '../services/trekService';

export default function TrekCategory() {
  const { season } = useParams();
  const { data } = useAsync(() => trekService.categories(), []);
  const cat = season && data?.find((c) => c.slug === season);
  const title = season ? (cat?.name || `${season[0].toUpperCase() + season.slice(1)} treks`) : 'All Himalayan Treks';
  return (
    <>
      <section className="border-b border-sand-200 bg-gradient-to-b from-sand-50 to-snow">
        <div className="wrap py-12 sm:py-14">
          <Seo title={title} path={season ? `/treks/season/${season}` : '/treks'} description={cat?.description ? `${cat.description} Browse dates, prices and book with Joyhimalaya.` : 'Browse every Joyhimalaya trek. Filter by season and difficulty, compare prices and book your seat.'} />
          <nav className="mb-4 text-sm text-stone-500" aria-label="Breadcrumb"><Link to="/" className="hover:text-forest-700">Home</Link> <span className="mx-1.5 text-stone-300">/</span> <span className="text-stone-700">Treks</span>{season && <><span className="mx-1.5 text-stone-300">/</span><span className="text-stone-700 capitalize">{season}</span></>}</nav>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-forest-600">Explore the Himalayas</p>
          <h1 className="mt-2 text-4xl font-extrabold text-forest-950 sm:text-5xl">{title}</h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-stone-600">{cat?.description || 'Browse upcoming departures, compare routes and difficulty, and book the trek that fits your season.'}</p>
        </div>
      </section>
      <div className="wrap py-10">
        <TrekList season={season} />
      </div>
    </>
  );
}

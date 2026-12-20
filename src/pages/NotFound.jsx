import { Link } from 'react-router-dom';
import Seo from '../components/common/Seo';
export default function NotFound() {
  return <div className="wrap py-32 text-center"><Seo title="Page not found" noindex /><p className="text-sm font-semibold uppercase tracking-[0.18em] text-forest-600">404</p><h1 className="mt-2 text-4xl font-extrabold text-forest-950">This trail does not exist</h1><p className="mt-3 text-stone-600">The page you are looking for has moved or was never here.</p><Link to="/treks" className="btn-primary mt-7">Browse treks</Link></div>;
}

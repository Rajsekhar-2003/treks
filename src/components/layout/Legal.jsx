import Seo from '../common/Seo';
export default function Legal({ title, path, intro, sections }) {
  return (
    <div className="wrap max-w-3xl py-14">
      <Seo title={title} path={path} description={intro} />
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-forest-600">Policy</p>
      <h1 className="mt-2 text-4xl font-extrabold text-forest-950">{title}</h1>
      <p className="mt-4 leading-relaxed text-stone-600">{intro}</p>
      {sections.map(([h, t]) => <section key={h} className="mt-8 border-t border-stone-200 pt-6"><h2 className="text-xl font-bold text-forest-950">{h}</h2><p className="mt-2 leading-relaxed text-stone-700">{t}</p></section>)}
      <p className="mt-10 rounded-lg bg-sand-50 px-4 py-3 text-xs text-stone-500 ring-1 ring-sand-200">This is a general template. Have it reviewed by a legal professional before relying on it.</p>
    </div>
  );
}

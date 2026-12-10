import Link from 'next/link';
import { areaGuides } from '@/data/area-guides';

/**
 * Longer, town-specific section for the areas Google is testing the site on
 * (Aurora and Newmarket as of the November 2026 report). Renders nothing for
 * areas without a guide.
 */
export default function AreaGuide({ slug }: { slug: string }) {
  const guide = areaGuides[slug];
  if (!guide) return null;
  return (
    <div className="animate-on-scroll">
      <p className="text-amber-600 font-semibold text-sm uppercase tracking-[0.2em] mb-3">{guide.eyebrow}</p>
      <h2 className="font-display text-3xl md:text-4xl font-bold text-gray-900 mb-4 tracking-tight">{guide.headline}</h2>
      <p className="text-gray-700 text-lg leading-relaxed mb-8">{guide.intro}</p>
      <div className="space-y-5">
        {guide.blocks.map((b) => (
          <div key={b.title} className="rounded-2xl border border-gray-100 bg-gray-50/60 p-6 md:p-7">
            <h3 className="font-display text-xl md:text-2xl font-bold text-gray-900 mb-3 tracking-tight">{b.title}</h3>
            <p className="text-gray-700 leading-relaxed">{b.body}</p>
            {b.link ? (
              <Link href={b.link.href} className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-amber-600 hover:text-amber-700">
                {b.link.label}
                <span aria-hidden="true">&rarr;</span>
              </Link>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
}

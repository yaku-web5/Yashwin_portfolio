import { useState } from 'react';
import { Award, BadgeCheck } from 'lucide-react';
import { Section } from '@/components/Section';
import { certifications, certStats } from '@/data/profile';

const categories = ['All', ...Array.from(new Set(certifications.map((certificate) => certificate.category)))];

export default function Certifications() {
  const [active, setActive] = useState('All');
  const visible = active === 'All' ? certifications : certifications.filter((certificate) => certificate.category === active);

  return (
    <Section id="certifications" eyebrow="Certificates" title="Proof of practice">
      <div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <span className="font-display text-5xl font-bold text-gradient">{certStats.count}</span>
          <span className="max-w-[140px] text-sm leading-snug text-zinc-400">{certStats.label}</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActive(category)}
              className={`rounded-full px-4 py-1.5 text-xs font-medium transition-all ${
                active === category
                  ? 'bg-violet-300 text-violet-950'
                  : 'border border-violet-300/20 bg-white/[0.04] text-zinc-400 hover:border-violet-300/60 hover:text-white'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {visible.map((certificate) => (
          <article key={certificate.title} className="glass-card glow-hover group overflow-hidden">
            {certificate.image && (
              <img
                src={certificate.image}
                alt={`${certificate.title} certificate earned by Yashwin Kaushal`}
                loading="lazy"
                className="h-44 w-full border-b border-violet-300/15 object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
              />
            )}
            <div className="flex items-start gap-4 p-6">
              <span className="rounded-xl bg-violet-400/10 p-2.5 text-violet-200 ring-1 ring-violet-400/30">
                <Award size={18} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="flex items-start gap-1.5 text-sm font-semibold leading-snug text-white">
                  {certificate.title}
                  <BadgeCheck size={14} className="mt-0.5 shrink-0 text-violet-300/90" />
                </p>
                <p className="mt-1 text-xs leading-relaxed text-zinc-400">{certificate.issuer}</p>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <span className="font-mono2 text-[10px] tracking-wider text-violet-200/80">{certificate.date}</span>
                  <span className="rounded-full border border-violet-300/20 px-2 py-0.5 text-[10px] text-zinc-400">
                    {certificate.category}
                  </span>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

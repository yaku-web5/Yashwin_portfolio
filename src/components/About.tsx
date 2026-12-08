import { Briefcase, GraduationCap, MapPin } from 'lucide-react';
import { Section } from '@/components/Section';
import { profile } from '@/data/profile';

export default function About() {
  return (
    <Section id="about" eyebrow="Profile" title="Training, practice, and purpose">
      <div className="grid gap-6 lg:grid-cols-5">
        <div className="glass-card glow-hover p-8 lg:col-span-2">
          <div className="mb-5 flex items-center gap-3">
            <span className="rounded-xl bg-violet-400/10 p-2.5 text-violet-200 ring-1 ring-violet-400/30">
              <GraduationCap size={20} />
            </span>
            <h3 className="font-display text-lg font-semibold text-white">Education</h3>
          </div>
          <div className="space-y-6">
            {profile.education.map((item) => (
              <div key={item.degree}>
                <p className="font-display text-base font-semibold text-white">{item.degree}</p>
                <p className="mt-1 text-sm text-zinc-400">{item.school}</p>
                <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-violet-200/80">
                  <MapPin size={12} /> {item.location}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card glow-hover p-8 lg:col-span-3">
          <div className="mb-5 flex items-center gap-3">
            <span className="rounded-xl bg-violet-400/10 p-2.5 text-violet-200 ring-1 ring-violet-400/30">
              <Briefcase size={20} />
            </span>
            <h3 className="font-display text-lg font-semibold text-white">Industrial training</h3>
          </div>
          <div className="space-y-7">
            {profile.experience.map((item) => (
              <div key={item.company} className="border-l border-violet-300/30 pl-5">
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                  <div>
                    <p className="font-display text-base font-semibold text-white">{item.company}</p>
                    <p className="mt-1 text-sm text-violet-200/80">{item.role}</p>
                  </div>
                  <div className="text-left sm:text-right">
                    <p className="font-mono2 text-xs tracking-wider text-zinc-300">{item.period}</p>
                    <p className="mt-1 text-xs text-zinc-500">{item.location}</p>
                  </div>
                </div>
                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-zinc-400">
                  {item.points.map((point) => (
                    <li key={point} className="flex gap-2.5">
                      <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-violet-300/80" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-violet-300/15 bg-violet-400/[0.04] p-7">
        <p className="font-mono2 mb-3 text-xs tracking-[0.25em] text-violet-200/80 uppercase">Summary</p>
        <p className="max-w-4xl leading-relaxed text-zinc-300">{profile.summary}</p>
      </div>
    </Section>
  );
}

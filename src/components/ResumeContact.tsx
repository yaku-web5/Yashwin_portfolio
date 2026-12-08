import { Download, FileText, Mail, MapPin, Phone } from 'lucide-react';
import { Section } from '@/components/Section';
import { profile } from '@/data/profile';

export default function ResumeContact() {
  return (
    <>
      <Section id="resume" eyebrow="Resume" title="Keep my details close">
        <a
          href={profile.resume.url}
          target="_blank"
          rel="noreferrer"
          className="glass-card glow-hover group flex items-center justify-between p-8"
        >
          <div className="flex items-center gap-5">
            <span className="rounded-xl bg-violet-400/10 p-3.5 text-violet-200 ring-1 ring-violet-400/30">
              <FileText size={24} />
            </span>
            <div>
              <p className="font-display text-base font-semibold text-white">{profile.resume.label}</p>
              <p className="mt-1 text-xs text-zinc-500">PDF · opens in a new tab</p>
            </div>
          </div>
          <span className="rounded-full border border-violet-300/20 p-2.5 text-zinc-400 transition-all group-hover:border-violet-300/60 group-hover:text-violet-200">
            <Download size={16} />
          </span>
        </a>
      </Section>

      <section id="contact" className="relative scroll-mt-20 overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute bottom-0 left-1/2 h-[300px] w-[640px] -translate-x-1/2 rounded-full bg-violet-500/15 blur-[110px]"
        />
        <div className="relative mx-auto max-w-3xl px-6 py-24 text-center sm:py-32">
          <p className="font-mono2 mb-3 text-xs tracking-[0.25em] text-violet-200/90 uppercase">Contact</p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Let&apos;s connect<span className="text-accent">.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl leading-relaxed text-zinc-400">
            I&apos;m ready to bring practical electrical training, careful drafting, and a safety-first mindset to my next opportunity.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-3 rounded-full bg-violet-300 px-7 py-3.5 text-sm font-semibold text-violet-950 transition-all hover:bg-violet-200 hover:shadow-[0_0_40px_-8px_rgba(192,132,252,0.8)]"
            >
              <Mail size={17} />
              Email me
            </a>
            <a
              href={`tel:${profile.phone.replaceAll(' ', '')}`}
              className="inline-flex items-center gap-3 rounded-full border border-violet-300/30 px-7 py-3.5 text-sm font-semibold text-violet-100 transition-all hover:border-violet-200/70 hover:bg-violet-400/10"
            >
              <Phone size={17} />
              Call me
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-5 text-sm text-zinc-400">
            <span className="inline-flex items-center gap-2"><MapPin size={15} className="text-violet-300" /> {profile.location}</span>
            <span className="inline-flex items-center gap-2"><Phone size={15} className="text-violet-300" /> {profile.phone}</span>
          </div>
        </div>

        <footer className="border-t border-violet-300/[0.12] py-8 text-center">
          <p className="font-mono2 text-xs tracking-wider text-zinc-600">© {new Date().getFullYear()} {profile.name} · Electrical Engineering Portfolio</p>
        </footer>
      </section>
    </>
  );
}

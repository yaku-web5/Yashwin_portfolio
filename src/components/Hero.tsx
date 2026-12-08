import { ArrowDown, FileText, Mail, MapPin, Phone, Zap } from 'lucide-react';
import { profile } from '@/data/profile';

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.17]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(192,132,252,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(192,132,252,0.12) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
          maskImage: 'radial-gradient(ellipse 80% 60% at 50% 40%, black, transparent)',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 60% at 50% 40%, black, transparent)',
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-violet-500/15 blur-[120px]"
      />

      <div className="relative mx-auto w-full max-w-6xl px-6 pt-24">
        <div className="animate-fade-up">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-300/20 bg-violet-400/[0.07] px-4 py-1.5 text-xs text-zinc-300">
            <span className="animate-pulse-dot inline-block h-2 w-2 rounded-full bg-violet-300" />
            Open to entry-level electrical engineering roles
          </div>

          <p className="font-mono2 mb-4 text-sm tracking-widest text-violet-200/90 uppercase">
            HELLO, I&apos;M
          </p>
          <h1 className="font-display max-w-4xl text-5xl font-bold leading-[1.1] tracking-tight text-white sm:text-6xl lg:text-7xl">
            {profile.name}
            <span className="text-accent">.</span>
          </h1>

          <p className="font-display mt-6 max-w-3xl text-xl text-zinc-300 sm:text-2xl">
            {profile.roles.join('  ·  ')}
          </p>

          <p className="mt-6 max-w-2xl leading-relaxed text-zinc-400">{profile.tagline}</p>

          <div className="mt-8 flex flex-wrap items-center gap-4 text-sm text-zinc-400">
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={15} className="text-violet-300/90" /> {profile.location}
            </span>
            <a
              href={`tel:${profile.phone.replaceAll(' ', '')}`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
            >
              <Phone size={15} className="text-violet-300/90" /> {profile.phone}
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-white"
            >
              <Mail size={15} className="text-violet-300/90" /> {profile.email}
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#resume"
              className="group inline-flex items-center gap-2 rounded-full bg-violet-300 px-6 py-3 text-sm font-semibold text-violet-950 transition-all hover:bg-violet-200 hover:shadow-[0_0_34px_-6px_rgba(192,132,252,0.8)]"
            >
              <FileText size={16} />
              View Resume
            </a>
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full border border-violet-300/30 px-6 py-3 text-sm font-semibold text-violet-100 transition-all hover:border-violet-200/70 hover:bg-violet-400/10"
            >
              <Zap size={16} />
              Explore my work
            </a>
          </div>
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll down"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-zinc-500 transition-colors hover:text-violet-200"
      >
        <ArrowDown size={20} className="animate-bounce" />
      </a>
    </section>
  );
}

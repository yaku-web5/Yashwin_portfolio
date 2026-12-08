import { ArrowUpRight, CircuitBoard } from 'lucide-react';
import { Section } from '@/components/Section';
import { projects } from '@/data/profile';

export default function Projects() {
  return (
    <Section id="projects" eyebrow="CAD projects" title="Technical drawings & schematics">
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.title}
            className="glass-card glow-hover group flex flex-col p-7 transition-transform duration-300 hover:-translate-y-1"
          >
            <div className="mb-5 flex items-start justify-between">
              <span className="rounded-xl bg-violet-400/10 p-2.5 text-violet-200 ring-1 ring-violet-400/30">
                <CircuitBoard size={18} />
              </span>
              <ArrowUpRight
                size={18}
                className="text-zinc-600 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-violet-200"
              />
            </div>

            <h3 className="font-display text-lg font-semibold text-white">{project.title}</h3>
            <p className="font-mono2 mt-1 text-xs tracking-wide text-violet-200/80">{project.tagline}</p>
            <p className="mt-4 flex-1 text-sm leading-relaxed text-zinc-400">{project.description}</p>

            <div className="mt-6 flex flex-wrap gap-2">
              {project.stack.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full bg-violet-400/[0.1] px-2.5 py-1 text-[11px] font-medium text-violet-100 ring-1 ring-violet-400/25"
                >
                  {skill}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

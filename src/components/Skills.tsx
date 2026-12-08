import { PencilRuler, Zap } from 'lucide-react';
import { Section } from '@/components/Section';
import { skillGroups } from '@/data/profile';

const iconMap = { PencilRuler, Zap };

type SkillIcon = keyof typeof iconMap;

export default function Skills() {
  return (
    <Section id="skills" eyebrow="Technical toolkit" title="What I work with">
      <div className="grid gap-6 md:grid-cols-3">
        {skillGroups.map((group) => {
          const Icon = iconMap[group.icon as SkillIcon] ?? PencilRuler;
          return (
            <div key={group.title} className="glass-card glow-hover flex flex-col p-7">
              <div className="mb-6 flex items-center gap-3">
                <span className="rounded-xl bg-violet-400/10 p-2.5 text-violet-200 ring-1 ring-violet-400/30">
                  <Icon size={19} />
                </span>
                <h3 className="font-display text-base font-semibold text-white">{group.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-violet-300/20 bg-white/[0.04] px-3 py-1.5 text-xs text-zinc-300 transition-colors hover:border-violet-300/60 hover:text-white"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}

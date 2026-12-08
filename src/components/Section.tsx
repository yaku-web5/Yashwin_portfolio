import { useState, useEffect, useRef, type ReactNode } from 'react';

export function useInView<T extends HTMLElement>(threshold = 0.15) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);

  return { ref, inView };
}

export function Section({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  children: ReactNode;
}) {
  const { ref, inView } = useInView<HTMLElement>();

  return (
    <section id={id} className="relative mx-auto max-w-6xl scroll-mt-20 px-6 py-20 sm:py-28">
      <div
        ref={ref}
        className={`transition-all duration-700 ${
          inView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
        }`}
      >
        <p className="font-mono2 mb-3 text-xs tracking-[0.25em] text-emerald-300/90 uppercase">
          {eyebrow}
        </p>
        <h2 className="font-display mb-12 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
}

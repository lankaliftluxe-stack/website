import Icon from "./Icon";

type Step = { icon: string; title: string; text: string };

// Boxless numbered journey for a green section: icon circles joined by a dashed flight path (vertical line on mobile).
// The wavy path assumes three equal columns.
export default function ProcessSteps({ steps }: { steps: Step[] }) {
  return (
    <ol className="relative grid w-full gap-12 md:grid-cols-3 md:gap-0">
      <svg aria-hidden viewBox="0 0 600 112" preserveAspectRatio="none" className="absolute inset-x-0 top-0 hidden h-28 w-full text-action-accent md:block">
        <path d="M100 56C170 -8 230 -8 300 56S430 120 500 56" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="8 8" vectorEffect="non-scaling-stroke" />
      </svg>
      {steps.map((s, i) => (
        <li key={s.title} data-aos="fade-up" data-aos-delay={i * 200} suppressHydrationWarning className="group relative flex gap-5 md:flex-col md:items-center md:px-6 md:text-center">
          {i < steps.length - 1 && <span aria-hidden className="absolute -bottom-12 left-10 top-20 border-l-2 border-dashed border-action-accent md:hidden" />}
          <span className="relative flex size-20 shrink-0 items-center justify-center rounded-full bg-neutral-white outline-1 outline-offset-8 outline-neutral-white/40 transition-transform duration-300 group-hover:-translate-y-1.5 motion-reduce:transition-none md:size-28">
            <Icon name={s.icon} size={40} color="var(--color-text-brand)" />
            <span className="absolute -right-1 -top-1 flex size-9 items-center justify-center rounded-full bg-action-accent type-body-bold text-text-on-accent">{i + 1}</span>
          </span>
          <div className="flex flex-col gap-2 md:mt-4 md:items-center">
            <h3 className="type-h4">{s.title}</h3>
            <p className="type-body max-w-70">{s.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

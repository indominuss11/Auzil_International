/** A slow horizontal belt of names. The first copy is the real list; the repeats are hidden from screen readers. Pauses on hover and under reduced motion. */
export function Belt({ names, label, reverse = false }: { names: string[]; label: string; reverse?: boolean }) {
  const set = (hidden: boolean) =>
    names.map((n) => (
      <li key={`${n}-${hidden}`} aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-10 sm:gap-14">
        <span className="text-3xl font-medium tracking-tight text-ink-900 sm:text-5xl">{n}</span>
        <span className="size-2 rounded-full bg-sage" aria-hidden="true" />
      </li>
    ));
  return (
    <div className="group overflow-hidden" role="group" aria-label={label}>
      <ul
        className={`flex w-max items-center gap-10 sm:gap-14 motion-safe:group-hover:[animation-play-state:paused] ${
          reverse ? "motion-safe:animate-logo-scroll-reverse" : "motion-safe:animate-logo-scroll"
        }`}
      >
        {set(false)}
        {set(true)}
        {set(true)}
        {set(true)}
      </ul>
    </div>
  );
}

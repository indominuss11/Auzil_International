/** A slow horizontal belt of names. The first copy is the real list; the repeats are hidden from screen readers. The belt keeps moving on hover: the name under the cursor lights up and the rest dim. Still under reduced motion. */
export function Belt({ names, label }: { names: string[]; label: string }) {
  const set = (hidden: boolean) =>
    names.map((n) => (
      <li key={`${n}-${hidden}`} aria-hidden={hidden || undefined} className="group/item flex shrink-0 items-center gap-10 py-3 transition-opacity duration-200 ease-out group-hover/belt:opacity-30 hover:!opacity-100 sm:gap-14">
        <span className="cursor-default text-3xl font-medium tracking-tight text-ink-900 transition-colors duration-200 ease-out group-hover/item:text-sage-700 sm:text-5xl">
          {n}
        </span>
        <span className="size-2 rounded-full bg-sage" aria-hidden="true" />
      </li>
    ));
  return (
    <div className="overflow-hidden" role="group" aria-label={label}>
      <ul className="group/belt flex w-max items-center gap-10 sm:gap-14 motion-safe:animate-logo-scroll">
        {set(false)}
        {set(true)}
        {set(true)}
        {set(true)}
      </ul>
    </div>
  );
}

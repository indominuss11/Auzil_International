/** A slow horizontal belt of names. The first copy is the real list; the repeats are hidden from screen readers. The belt keeps moving on hover: the name under the cursor lights up and the rest dim. Still under reduced motion. The ends fade out so names never touch the screen edge. */
export function Belt({ names, label }: { names: string[]; label: string }) {
  const set = (hidden: boolean) =>
    names.map((n) => (
      <li key={`${n}-${hidden}`} aria-hidden={hidden || undefined} className="group/item flex shrink-0 items-center gap-8 py-3 transition-opacity duration-200 ease-out group-hover/belt:opacity-30 hover:!opacity-100 sm:gap-12">
        <span className="cursor-default text-xl font-medium tracking-tight text-ink-900 transition-colors duration-200 ease-out group-hover/item:text-sage-700 sm:text-3xl">
          {n}
        </span>
        <span className="size-2 rounded-full bg-sage" aria-hidden="true" />
      </li>
    ));
  return (
    <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]" role="group" aria-label={label}>
      <ul className="group/belt flex w-max items-center gap-8 sm:gap-12 motion-safe:animate-logo-scroll">
        {set(false)}
        {set(true)}
        {set(true)}
        {set(true)}
      </ul>
    </div>
  );
}

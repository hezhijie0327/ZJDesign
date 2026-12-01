import { META } from "@hezhijie0327/zjdesign/styles";

/** Section heading: mono eyebrow number + serif title + a hairline running
 *  to the edge (the ZJBlog section-separator rhythm). */
export function SectionHeading({ id, eyebrow, title }: { id: string; eyebrow: string; title: string }) {
  return (
    <h2 id={id} className="mb-5 mt-14 flex scroll-mt-20 items-baseline gap-3 first:mt-0">
      <span className={META}>{eyebrow}</span>
      <span className="font-serif text-xl font-bold text-ink">{title}</span>
      <span className="h-px flex-1 bg-line" />
    </h2>
  );
}

import { useImgFallback } from "../../hooks/useImgFallback.ts";
import { cn } from "../../styles/index.ts";

export type AvatarSize = "xs" | "sm" | "md" | "lg";

const SIZES: Record<AvatarSize, string> = {
  xs: "size-5 text-[10px]",
  sm: "size-6 text-xs",
  md: "size-8 text-sm",
  lg: "size-10 text-base",
};

export interface AvatarProps {
  /** Display name — drives the fallback initial (first grapheme) and the
   *  accessible label */
  name: string;
  /** Image source; a missing or failed source falls back to the initial */
  src?: string;
  size?: AvatarSize;
  className?: string;
}

/** The family avatar: a round identity disc that keeps its slot when the
 *  image dies — the name's first grapheme on the accent-soft ground (the
 *  chat / comment identity tier; editorial bylines keep AuthorCard). */
export function Avatar({ name, src, size = "md", className }: AvatarProps) {
  const [failed, markFailed, imgRef] = useImgFallback(src);
  const initial = Array.from(name)[0] ?? "";
  return (
    <span
      aria-label={name}
      className={cn(
        "grid shrink-0 select-none place-items-center overflow-hidden rounded-full bg-accent-soft font-medium text-accent",
        SIZES[size],
        className,
      )}
      role="img"
    >
      {failed || !src ? (
        initial
      ) : (
        <img ref={imgRef} alt="" className="size-full object-cover" onError={markFailed} src={src} />
      )}
    </span>
  );
}

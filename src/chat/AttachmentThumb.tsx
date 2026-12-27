import { FileTypeIcon } from "../atoms/FileTypeIcon/FileTypeIcon.tsx";
import { Image } from "../atoms/Image/Image.tsx";
import { cn } from "../styles/cn.ts";

const IMAGE_EXT = /\.(?:avif|bmp|gif|jpe?g|png|svg|webp)(?:$|\?|#)/i;
const NON_IMAGE_EXT = /\.(?:pdf|zip|gz|docx?|xlsx?|pptx?|txt|md|json|csv|mp3|wav|mp4|mov)(?:$|\?|#)/i;

export interface AttachmentThumbSource {
  thumbnail?: string;
  src?: string;
  url?: string;
  name?: string;
  type?: string;
  mimeType?: string;
}

/** Resolve an attachment preview thumbnail: explicit thumbnail wins; then an
 *  image type/mime, data:image URI, image extension, or blob: preview URL
 *  (extensionless CDN and object-URL images included) resolve to src/url. */
export function attachmentThumbSrc(att: AttachmentThumbSource): string | undefined {
  if (att.thumbnail) return att.thumbnail;
  const candidate = att.src || att.url;
  if (!candidate) return undefined;
  if (att.type === "image" || att.mimeType?.startsWith("image/")) return candidate;
  if (candidate.startsWith("data:image/") || IMAGE_EXT.test(candidate) || IMAGE_EXT.test(att.name ?? "")) {
    return candidate;
  }
  if (candidate.startsWith("blob:") && !NON_IMAGE_EXT.test(att.name ?? "")) {
    return candidate;
  }
  return undefined;
}

/** Shared attachment thumbnail on the Image atom with FileTypeIcon failure tile. */
export function AttachmentThumb({
  src,
  alt,
  className,
  fallbackClassName,
}: {
  src?: string;
  alt: string;
  className?: string;
  fallbackClassName?: string;
}) {
  return (
    <Image
      alt={alt}
      className={cn("size-full object-cover", className)}
      fallback={<FileTypeIcon name={alt} />}
      fallbackClassName={cn("flex size-full items-center justify-center", fallbackClassName)}
      src={src}
    />
  );
}

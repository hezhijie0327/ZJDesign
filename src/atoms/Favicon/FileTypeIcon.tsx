import {
  FileArchive,
  FileAudio,
  FileCode,
  File as FileIcon,
  FileImage,
  FileSpreadsheet,
  FileText,
  FileVideo,
} from "lucide-react";

import { cn } from "../../styles/index.ts";

export type FileType =
  | "pdf"
  | "doc"
  | "sheet"
  | "slide"
  | "image"
  | "audio"
  | "video"
  | "code"
  | "archive"
  | "text"
  | "file";

const EXT_MAP: Record<string, FileType> = {};
const register = (kind: FileType, exts: string[]) => {
  for (const ext of exts) EXT_MAP[ext] = kind;
};
register("pdf", ["pdf"]);
register("doc", ["doc", "docx", "odt", "rtf", "pages"]);
register("sheet", ["xls", "xlsx", "csv", "ods", "numbers"]);
register("slide", ["ppt", "pptx", "odp", "key"]);
register("image", ["png", "jpg", "jpeg", "gif", "webp", "svg", "avif", "bmp", "ico"]);
register("audio", ["mp3", "wav", "ogg", "flac", "m4a", "aac"]);
register("video", ["mp4", "mov", "webm", "mkv", "avi", "m4v"]);
register("code", [
  "js",
  "ts",
  "tsx",
  "jsx",
  "py",
  "go",
  "rs",
  "java",
  "c",
  "cpp",
  "sh",
  "json",
  "yml",
  "yaml",
  "toml",
  "html",
  "css",
]);
register("archive", ["zip", "tar", "gz", "rar", "7z"]);
register("text", ["txt", "md", "log"]);

export const fileTypeOf = (filenameOrExt: string): FileType => {
  const ext = filenameOrExt.includes(".") ? filenameOrExt.split(".").pop()!.toLowerCase() : filenameOrExt.toLowerCase();
  return EXT_MAP[ext] ?? "file";
};

const FACES: Record<FileType, { Icon: typeof FileIcon; tone: string }> = {
  pdf: { Icon: FileText, tone: "text-danger" },
  doc: { Icon: FileText, tone: "text-accent" },
  sheet: { Icon: FileSpreadsheet, tone: "text-ok" },
  slide: { Icon: FileText, tone: "text-warning" },
  image: { Icon: FileImage, tone: "text-accent" },
  audio: { Icon: FileAudio, tone: "text-ink-2" },
  video: { Icon: FileVideo, tone: "text-ink-2" },
  code: { Icon: FileCode, tone: "text-accent" },
  archive: { Icon: FileArchive, tone: "text-ink-3" },
  text: { Icon: FileText, tone: "text-ink-2" },
  file: { Icon: FileIcon, tone: "text-ink-3" },
};

export interface FileTypeIconProps {
  /** A filename or bare extension ("docx") */
  name: string;
  size?: number;
  className?: string;
}

/** FileTypeIcon: the extension-keyed document icon with a tone per family
 *  (pdf danger, sheets ok, docs gold…). Deterministic from the name. */
export function FileTypeIcon({ name, size = 16, className }: FileTypeIconProps) {
  const { Icon, tone } = FACES[fileTypeOf(name)];
  return <Icon aria-hidden="true" className={cn(tone, className)} size={size} strokeWidth={1.75} />;
}

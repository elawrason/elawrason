import type { ImageSlot } from "@/backend";
import { cn } from "@/lib/utils";

const ASPECT_CLASSES = {
  portrait: "aspect-[4/5]",
  landscape: "aspect-[4/3]",
  square: "aspect-square",
  wide: "aspect-[16/10]",
} as const;

const VARIANT_CLASSES = {
  card: "placeholder-grid",
  photo: "placeholder-grid",
  drawing: "placeholder-diag",
} as const;

export type PlaceholderAspect = keyof typeof ASPECT_CLASSES;
export type PlaceholderVariant = keyof typeof VARIANT_CLASSES;

/**
 * Renders a project image slot. When `assetUrl` is present the real image is
 * shown; otherwise a clearly labelled blueprint drafting placeholder is drawn
 * from the slot's `name` and optional `caption`.
 *
 * Pass `aspect={null}` to let a parent frame (e.g. `.photo-flow-frame`) own the
 * aspect ratio and have the image fill it.
 */
export function PlaceholderImage({
  slot,
  variant = "photo",
  aspect = "landscape",
  ocid,
  className,
}: {
  slot: ImageSlot;
  variant?: PlaceholderVariant;
  aspect?: PlaceholderAspect | null;
  ocid?: string;
  className?: string;
}) {
  const alt = slot.caption ?? slot.name;
  const aspectClass = aspect ? ASPECT_CLASSES[aspect] : undefined;

  if (slot.assetUrl) {
    return (
      <div
        className={cn(
          "relative overflow-hidden bg-muted",
          aspectClass,
          className,
        )}
      >
        <img
          src={slot.assetUrl}
          alt={alt}
          loading="lazy"
          className="h-full w-full object-cover"
          data-ocid={ocid ?? "image.asset"}
        />
      </div>
    );
  }

  const label = /placeholder/i.test(slot.name)
    ? slot.name
    : `${slot.name} — placeholder`;

  return (
    <div
      className={cn(
        "relative flex flex-col items-center justify-center overflow-hidden border border-border px-4 text-center",
        VARIANT_CLASSES[variant],
        aspectClass,
        className,
      )}
      data-ocid={ocid ?? "image.placeholder"}
    >
      <span className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground">
        {label}
      </span>
      {slot.caption && (
        <span className="mt-1.5 max-w-[85%] font-mono text-[0.6rem] uppercase tracking-[0.15em] text-muted-foreground/70">
          {slot.caption}
        </span>
      )}
    </div>
  );
}

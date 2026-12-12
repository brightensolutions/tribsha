"use client";
import { useState } from "react";
import { cn } from "@/lib/utils";

const exts = ["png", "jpg", "jpeg", "webp", "avif", "PNG", "JPG", "JPEG"];
const bare = (s: string) => s.startsWith("/images/") && !/\.[a-zA-Z0-9]{3,4}$/.test(s);

export default function Photo({ src, alt, className, fallback, eager }: { src: string; alt: string; className?: string; fallback?: string; eager?: boolean }) {
  const [i, setI] = useState(0);
  const auto = bare(src);
  const url = auto ? `${src}.${exts[i]}` : src;
  if (i >= exts.length || (!auto && i > 0)) {
    if (fallback) return <Photo src={fallback} alt={alt} className={className} eager={eager} />;
    return (
      <div role="img" aria-label={alt} className={cn("flex items-end bg-gradient-to-br from-v to-pd p-3 text-xs text-white/60", className)}>
        {process.env.NODE_ENV !== "production" && src.startsWith("/images/") ? `Add public${src}.jpg` : null}
      </div>
    );
  }
  // eslint-disable-next-line @next/next/no-img-element
  // The ref check catches images that failed before React hydrated, when onError never fires.
  return <img key={url} ref={(el) => { if (el && el.complete && el.naturalWidth === 0) setI((n) => n + 1); }} src={url} alt={alt} loading={eager ? "eager" : "lazy"} onError={() => setI((n) => n + 1)} className={cn("object-cover", className)} />;
}

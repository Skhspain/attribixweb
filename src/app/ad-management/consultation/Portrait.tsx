"use client";

import React from "react";

// Portrait with an initials fallback. The initials are always rendered
// underneath, so a missing, blocked or slow photo never leaves a gap or shifts
// the layout. A plain <img> is used on purpose: the photo is small enough not
// to need the image optimizer, and it loads without any JavaScript.
export default function Portrait({ src, name, initials }: { src: string | null; name: string; initials: string }) {
  const ref = React.useRef<HTMLImageElement | null>(null);
  const [failed, setFailed] = React.useState(false);

  // The image can fail before React attaches onError.
  React.useEffect(() => {
    const img = ref.current;
    if (img?.complete && img.naturalWidth === 0) setFailed(true);
  }, []);

  return (
    <div className="relative m-1.5 h-24 w-24 shrink-0 lg:h-[76px] lg:w-[76px] overflow-hidden rounded-full bg-[#1b2340] ring-2 ring-cyan-300/40 ring-offset-4 ring-offset-[#0E0F28] xl:h-[120px] xl:w-[120px]">
      <span
        aria-hidden
        className="absolute inset-0 flex items-center justify-center text-2xl font-semibold tracking-tight text-white/90 lg:text-[28px]"
      >
        {initials}
      </span>
      {src && !failed && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          ref={ref}
          src={src}
          alt={name}
          width={120}
          height={120}
          decoding="async"
          onError={() => setFailed(true)}
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
    </div>
  );
}

import type { SVGProps } from 'react';

/**
 * The VisDelta mark: state A (circle) and state B (triangle) overlap; their difference Δ is the amber overlap.
 * Solid, with no gaps between the pieces; cropped to its ink, because the site shows the mark at 16 px.
 * Masters and the full kit: output/brand-kit (source/vdkit.py).
 */
export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="12 44 232 167" fill="none" aria-hidden="true" {...props}>
      <g transform="translate(147.75 210.35) scale(1.09)">
        <path fill="#4269d0" d="M-10.73 -133.84A68 68 0 1 0 -77.27 -18.58Z" />
        <path fill="#ff725c" d="M0 -152.42L88 0L-88 0L-77.27 -18.58A68 68 0 0 0 -10.73 -133.84Z" />
        <path fill="#efb118" d="M-10.73 -133.84A68 68 0 0 1 -77.27 -18.58Z" />
      </g>
    </svg>
  );
}

export function Wordmark() {
  return (
    <span className="inline-flex items-center gap-2 font-semibold tracking-tight">
      <Logo className="h-4 w-auto" />
      VisDelta
    </span>
  );
}

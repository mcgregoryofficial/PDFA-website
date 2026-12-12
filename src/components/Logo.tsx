import { ORG } from '@/data/org';
import { asset } from '@/lib/paths';

/**
 * PDFA's original logo, as supplied. It is not redesigned, recoloured, cropped or distorted.
 * The artwork has a light background, so it sits on a white rounded tile to keep its own
 * colours intact against the dark page rather than altering the file.
 *
 * To replace it, drop a new file at public/logo.jpg (or change the name here).
 */
export default function Logo({ size = 38, showName = true }: { size?: number; showName?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <span
        style={{ width: size, height: size }}
        className="grid shrink-0 place-items-center overflow-hidden rounded-md bg-white p-[2px] ring-1 ring-line-2"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={asset('/logo.jpg')}
          alt="Protein Design For Africa"
          width={size}
          height={size}
          className="h-full w-full rounded-[3px] object-contain"
        />
      </span>
      {showName && (
        <span className="flex flex-col leading-none">
          <span className="text-[15px] font-semibold tracking-tight text-sand">{ORG.short}</span>
          <span className="mt-1 hidden text-[10px] uppercase tracking-[0.14em] text-sand/50 sm:block">
            Protein Design For Africa
          </span>
        </span>
      )}
    </span>
  );
}

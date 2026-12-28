import { Camera } from 'lucide-react';

interface PhotoPlaceholderProps {
  slot: string;
  label: string;
  brief: string;
  ratioLabel?: string;
  tone?: 'ivory' | 'forest';
  aspectClass?: string;
  className?: string;
  onClick?: () => void;
}

/**
 * Editorial photography placeholder strictly adhering to the requirement
 * that no stock or AI-generated cultural imagery be used before real
 * MMCV photographs are supplied.
 */
export function PhotoPlaceholder({
  slot,
  label,
  brief,
  ratioLabel,
  tone = 'ivory',
  aspectClass = 'aspect-[16/10]',
  className = '',
  onClick,
}: PhotoPlaceholderProps) {
  const isForest = tone === 'forest';

  const surfaceClasses = isForest
    ? 'bg-forest-deep border-forest-line text-ivory'
    : 'bg-ivory-deep border-ivory-line text-ink';

  const mutedClasses = isForest ? 'text-ivory/75' : 'text-ink-muted';
  const kickerClasses = isForest ? 'text-ochre' : 'text-ochre-ink';
  const cropMarkClasses = isForest ? 'border-ochre/60' : 'border-forest/35';

  const innerContent = (
    <div
      className={`relative w-full ${aspectClass} overflow-hidden border ${surfaceClasses} flex flex-col justify-between p-5 sm:p-6 md:p-7 text-left transition-transform duration-200 ease-out ${
        onClick ? 'group-hover:scale-[1.01] cursor-pointer' : ''
      } ${className}`}
    >
      {/* Subtle architectural crop marks (generic editorial framing only) */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-3 left-3 w-3.5 h-3.5 border-t border-l ${cropMarkClasses}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-3 right-3 w-3.5 h-3.5 border-t border-r ${cropMarkClasses}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-3 left-3 w-3.5 h-3.5 border-b border-l ${cropMarkClasses}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-3 right-3 w-3.5 h-3.5 border-b border-r ${cropMarkClasses}`}
      />

      <div className="flex items-center justify-between gap-3 text-xs tracking-wider uppercase font-semibold">
        <span className={`inline-flex items-center gap-1.5 ${kickerClasses}`}>
          <Camera className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{slot}</span>
        </span>
        {ratioLabel ? (
          <span className={`tabular-nums ${mutedClasses}`}>{ratioLabel}</span>
        ) : (
          <span className={mutedClasses}>Photo Pending</span>
        )}
      </div>

      <div className="my-auto py-4 max-w-md">
        <p
          className={`font-display font-bold text-xl sm:text-2xl leading-tight tracking-tight ${
            isForest ? 'text-ivory' : 'text-forest'
          }`}
        >
          {label}
        </p>
        <p className={`mt-2 text-xs sm:text-sm leading-relaxed ${mutedClasses}`}>
          {brief}
        </p>
      </div>

      <div
        className={`flex items-center justify-between gap-2 pt-3 border-t text-[11px] sm:text-xs ${
          isForest ? 'border-forest-line/80 text-ivory/70' : 'border-ivory-line text-ink-muted'
        }`}
      >
        <span>Placeholder for supplied MMCV photography</span>
        {onClick && (
          <span className={`font-semibold whitespace-nowrap shrink-0 ${kickerClasses}`}>
            View brief
          </span>
        )}
      </div>
    </div>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className="group block w-full text-left focus-visible:outline-2 focus-visible:outline-ochre focus-visible:outline-offset-2"
        aria-label={`Inspect photo placeholder brief: ${label}`}
      >
        {innerContent}
      </button>
    );
  }

  return innerContent;
}

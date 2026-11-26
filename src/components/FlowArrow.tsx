/**
 * An arrow with a dashed line that keeps flowing toward the next step, plus a
 * small light that travels along it. Horizontal on desktop, vertical on phones.
 */
export function FlowArrow({ label }: { label?: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-2 text-cream/80" aria-hidden="true">
      {label && (
        <span className="whitespace-nowrap rounded-full border border-cream/20 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.16em]">
          {label}
        </span>
      )}

      {/* Desktop: left → right */}
      <svg className="hidden lg:block" width="88" height="24" viewBox="0 0 88 24" fill="none">
        <path className="flow-line" d="M2 12 H76" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M70 5 L80 12 L70 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <circle className="flow-dot" r="3.5" fill="#FBF4E9">
          <animateMotion dur="1.6s" repeatCount="indefinite" path="M2 12 H74" />
        </circle>
      </svg>

      {/* Phones and tablets: top → bottom */}
      <svg className="lg:hidden" width="24" height="72" viewBox="0 0 24 72" fill="none">
        <path className="flow-line" d="M12 2 V60" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M5 54 L12 64 L19 54" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <circle className="flow-dot" r="3.5" fill="#FBF4E9">
          <animateMotion dur="1.6s" repeatCount="indefinite" path="M12 2 V58" />
        </circle>
      </svg>
    </div>
  )
}

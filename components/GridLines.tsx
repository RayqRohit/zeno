export default function GridLines({ showLines = true }: { showLines?: boolean }) {
  return (
    <>
      {/* Subtle 6% opacity dot pattern matching Framer's BG Pattern */}
      <div
        aria-hidden="true"
        className="bg-noise-pattern pointer-events-none fixed inset-0 z-0 opacity-[0.06]"
      />
      {/* Architectural vertical grid lines matching Framer's BG Lines (center + +/-400px) */}
      {showLines && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 flex items-center justify-center gap-[180px] sm:gap-[320px] lg:gap-[400px] overflow-hidden"
        >
          <div className="h-full w-px bg-[#161616]" />
          <div className="h-full w-px bg-[#161616]" />
          <div className="h-full w-px bg-[#161616]" />
        </div>
      )}
    </>
  );
}

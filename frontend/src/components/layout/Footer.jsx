export default function Footer() {
  return (
    <footer className="border-t border-line mt-24">
      <div className="max-w-6xl mx-auto px-5 lg:px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-lg bg-signal-soft border border-signal/30 flex items-center justify-center">
            <div className="w-2 h-2 rounded-full bg-signal" />
          </div>
          <span className="font-display font-semibold text-sm text-white">
            PrepPilot<span className="text-signal">.</span>
          </span>
        </div>
        <p className="text-xs text-ink2 font-mono">Built for the placement grind.</p>
      </div>
    </footer>
  );
}

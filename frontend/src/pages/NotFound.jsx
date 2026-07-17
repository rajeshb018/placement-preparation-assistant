import { Link } from "react-router-dom";
import { Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-5 text-center">
      <div className="w-14 h-14 rounded-2xl bg-signal-soft border border-signal/30 flex items-center justify-center mb-5">
        <Compass className="w-6 h-6 text-signal" />
      </div>
      <h1 className="font-display text-3xl font-semibold mb-2">Off the map</h1>
      <p className="text-ink2 max-w-sm mb-7">
        That page doesn't exist. Let's get you back to somewhere useful.
      </p>
      <Link to="/" className="btn-primary">
        Back to home
      </Link>
    </div>
  );
}

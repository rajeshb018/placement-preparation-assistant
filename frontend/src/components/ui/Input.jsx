export function Field({ label, htmlFor, error, children, hint }) {
  return (
    <div>
      {label && (
        <label htmlFor={htmlFor} className="label">
          {label}
        </label>
      )}
      {children}
      {hint && !error && <p className="text-xs text-ink2 mt-1.5">{hint}</p>}
      {error && <p className="text-xs text-bad mt-1.5">{error}</p>}
    </div>
  );
}

export default function Input({ className = "", ...props }) {
  return <input className={`input ${className}`} {...props} />;
}

export function Select({ className = "", children, ...props }) {
  return (
    <select className={`input appearance-none ${className}`} {...props}>
      {children}
    </select>
  );
}

export function Textarea({ className = "", ...props }) {
  return <textarea className={`input resize-y min-h-[120px] ${className}`} {...props} />;
}

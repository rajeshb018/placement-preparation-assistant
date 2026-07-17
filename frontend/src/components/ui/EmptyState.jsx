export default function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-16 px-6">
      {Icon && (
        <div className="w-12 h-12 rounded-full bg-surface-raised border border-line flex items-center justify-center mb-4">
          <Icon className="w-5 h-5 text-ink2" />
        </div>
      )}
      <h3 className="font-display font-semibold text-white mb-1.5">{title}</h3>
      {description && <p className="text-sm text-ink2 max-w-sm mb-5">{description}</p>}
      {action}
    </div>
  );
}

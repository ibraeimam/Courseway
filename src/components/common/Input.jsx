export default function Input({ label, error, className = "", ...props }) {
  return (
    <div className="grid gap-2 mb-4">
      {label && <label className="text-[13px] font-semibold text-[var(--slate)]" htmlFor={props.id}>{label}</label>}
      <input {...props} className={`h-[52px] w-full rounded-lg border px-4 outline-none bg-[var(--white)] text-[var(--slate)] ${error ? "border-red-600" : "border-[var(--border)]"} focus:border-[var(--blue)] focus:ring-[3px] focus:ring-blue-500/10 ${className}`} />
      <div className="min-h-4 text-xs text-red-700">{error}</div>
    </div>
  );
}

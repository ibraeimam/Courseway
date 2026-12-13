export default function Toast({ toast }) {
  if (!toast) return null;
  return <div className={`fixed right-6 bottom-6 z-[60] w-[360px] min-h-[60px] rounded-lg border border-l-4 bg-[var(--white)] p-4 px-5 text-[var(--slate)] shadow-lg max-md:left-6 max-md:right-6 max-md:w-auto ${toast.error ? "border-red-300 border-l-red-600" : "border-green-200 border-l-[var(--green)]"}`} role="status">{toast.message}</div>;
}

import Button from "./Button";
import { useEffect } from "react";

export default function Modal({ modal, onCancel, onConfirm }) {
  useEffect(() => {
    if (!modal) return;
    const handler = (event) => event.key === "Escape" && onCancel();
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [modal, onCancel]);
  if (!modal) return null;
  const stacked = Boolean(modal.destructive && modal.keepLabel);
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-slate-900/40 p-5" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onCancel()}>
      <section className={`w-full rounded-xl bg-[var(--white)] p-6 shadow-2xl ${stacked ? "max-w-[480px]" : "max-w-[480px]"}`} role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <h2 id="modal-title" className="m-0 mb-4 text-[22px] text-[var(--navy)]">{modal.title}</h2>
        {stacked ? (
          <>
            <p className="mb-2 text-sm leading-[1.55] text-[var(--muted)]">{modal.copy}</p>
            {modal.detail && <p className="mb-5 text-xs leading-[1.5] text-[var(--muted)]">{modal.detail}</p>}
            <div className="mt-5 grid gap-3">
              <Button variant="destructive" onClick={onConfirm}>{modal.confirmLabel}</Button>
              <Button variant="secondary" onClick={onCancel}>{modal.keepLabel || "Keep enrollment"}</Button>
            </div>
          </>
        ) : (
          <>
            <p className="text-[var(--muted)] leading-[1.5]">{modal.copy}</p>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <Button variant="secondary" onClick={onCancel}>Cancel</Button>
              <Button variant="primary" onClick={onConfirm}>{modal.confirmLabel}</Button>
            </div>
          </>
        )}
      </section>
    </div>
  );
}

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
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-slate-900/40 p-5" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onCancel()}>
      <section className="w-full max-w-[480px] rounded-xl bg-[var(--white)] p-6 shadow-2xl" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <h2 id="modal-title" className="m-0 mb-2.5 text-[22px] text-[var(--navy)]">{modal.title}</h2>
        <p className="text-[var(--muted)] leading-[1.5]">{modal.copy}</p>
        <div className="grid grid-cols-2 gap-3 mt-6">
          <Button variant="secondary" onClick={onCancel}>Cancel</Button>
          <Button variant={modal.destructive ? "destructive" : "primary"} onClick={onConfirm}>{modal.confirmLabel}</Button>
        </div>
      </section>
    </div>
  );
}

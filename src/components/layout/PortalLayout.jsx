import { Outlet } from "react-router-dom";
import Topbar from "./Topbar";
import Modal from "../common/Modal";
import Toast from "../common/Toast";
import { useApp } from "../../context/AppContext";

export default function PortalLayout() {
  const { modal, setModal, toast } = useApp();
  return (
    <main className="min-h-screen bg-[var(--bg)]">
      <Topbar />
      <Outlet />
      <Modal modal={modal} onCancel={() => setModal(null)} onConfirm={() => { modal?.onConfirm(); setModal(null); }} />
      <Toast toast={toast} />
    </main>
  );
}

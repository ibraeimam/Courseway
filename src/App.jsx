import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Login from "./pages/Login";
import CreateAccount from "./pages/CreateAccount";
import Dashboard from "./pages/Dashboard";
import CourseCatalog from "./pages/CourseCatalog";
import CourseDetails from "./pages/CourseDetails";
import MyCourses from "./pages/MyCourses";
import MySchedule from "./pages/MySchedule";
import AdminDashboard from "./pages/AdminDashboard";
import PortalLayout from "./components/layout/PortalLayout";
import { useApp } from "./context/AppContext";
import Modal from "./components/common/Modal";
import Toast from "./components/common/Toast";

export default function App() {
  const location = useLocation();
  const { modal, setModal, toast, role } = useApp();
  useEffect(() => { window.scrollTo(0, 0); }, [location.pathname]);
  const auth = location.pathname === "/login" || location.pathname === "/create";
  return (
    <>
      {auth && <><Routes><Route path="/login" element={<Login />} /><Route path="/create" element={<CreateAccount />} /></Routes><Modal modal={modal} onCancel={() => setModal(null)} onConfirm={() => { modal?.onConfirm(); setModal(null); }} /><Toast toast={toast} /></>}
      {!auth && <Routes>
        <Route element={<PortalLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/catalog" element={<CourseCatalog />} />
          <Route path="/detail" element={<CourseDetails />} />
          <Route path="/courses" element={<MyCourses />} />
          <Route path="/schedule" element={<MySchedule />} />
          <Route path="/admin" element={role === "admin" ? <AdminDashboard /> : <Navigate to="/dashboard" replace />} />
        </Route>
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>}
      {location.pathname === "/" && <Navigate to="/login" replace />}
    </>
  );
}

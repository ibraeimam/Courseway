import { createContext, useContext, useEffect, useState } from "react";
import { courses as initialCourses } from "../data/courses";

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [registered, setRegistered] = useState(() => {
    const saved = localStorage.getItem("courseway-enrollment");
    return saved ? JSON.parse(saved) : ["Data Structures", "Linear Algebra", "Academic Writing"];
  });
  const [dark, setDark] = useState(() => localStorage.getItem("courseway-theme") === "dark");
  const [modal, setModal] = useState(null);
  const [toast, setToast] = useState(null);
  const [role, setRole] = useState(() => localStorage.getItem("courseway-role") || "student");
  const [catalogCourses, setCatalogCourses] = useState(() => {
    const saved = localStorage.getItem("courseway-catalog");
    return saved ? JSON.parse(saved) : initialCourses;
  });
  const student = { name: "Maya Bennett", id: "20240128", email: "maya.bennett@university.edu" };

  useEffect(() => {
    document.body.classList.toggle("dark", dark);
    localStorage.setItem("courseway-theme", dark ? "dark" : "light");
  }, [dark]);

  useEffect(() => {
    localStorage.setItem("courseway-enrollment", JSON.stringify(registered));
  }, [registered]);
  useEffect(() => {
    localStorage.setItem("courseway-catalog", JSON.stringify(catalogCourses));
  }, [catalogCourses]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(timer);
  }, [toast]);

  const registerCourse = (title) => setRegistered((current) => current.includes(title) ? current : [...current, title]);
  const dropCourse = (title) => setRegistered((current) => current.filter((item) => item !== title));
  const addCatalogCourse = (course) => setCatalogCourses((current) => [...current, course]);
  const showToast = (message, error = false) => setToast({ message, error });

  return (
    <AppContext.Provider value={{ registered, registerCourse, dropCourse, dark, setDark, modal, setModal, toast, showToast, student, role, setRole, catalogCourses, addCatalogCourse }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}

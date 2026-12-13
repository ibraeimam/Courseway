import { createContext, useContext, useEffect, useState } from "react";

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [registered, setRegistered] = useState(() => {
    const saved = localStorage.getItem("courseway-enrollment");
    return saved ? JSON.parse(saved) : ["Data Structures", "Linear Algebra", "Academic Writing"];
  });
  const [dark, setDark] = useState(() => localStorage.getItem("courseway-theme") === "dark");
  const [modal, setModal] = useState(null);
  const [toast, setToast] = useState(null);
  const student = { name: "Maya Bennett", id: "20240128", email: "maya.bennett@university.edu" };

  useEffect(() => {
    document.body.classList.toggle("dark", dark);
    localStorage.setItem("courseway-theme", dark ? "dark" : "light");
  }, [dark]);

  useEffect(() => {
    localStorage.setItem("courseway-enrollment", JSON.stringify(registered));
  }, [registered]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(timer);
  }, [toast]);

  const registerCourse = (title) => setRegistered((current) => current.includes(title) ? current : [...current, title]);
  const dropCourse = (title) => setRegistered((current) => current.filter((item) => item !== title));
  const showToast = (message, error = false) => setToast({ message, error });

  return (
    <AppContext.Provider value={{ registered, registerCourse, dropCourse, dark, setDark, modal, setModal, toast, showToast, student }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}

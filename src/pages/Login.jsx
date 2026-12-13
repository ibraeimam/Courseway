import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import WelcomePanel from "../components/layout/WelcomePanel";
import Input from "../components/common/Input";
import Button from "../components/common/Button";
import { isValidEmail } from "../utils/validation";
import { useApp } from "../context/AppContext";

export default function Login() {
  const navigate = useNavigate();
  const { showToast, setRole } = useApp();
  const [values, setValues] = useState({ email: "maya.bennett@university.edu", password: "courseway2026" });
  const [errors, setErrors] = useState({});
  const submit = (event) => {
    event.preventDefault();
    const next = {};
    if (!isValidEmail(values.email)) next.email = "Enter a valid university email.";
    if (values.password.length < 8) next.password = "Password must be at least 8 characters.";
    setErrors(next);
    if (!Object.keys(next).length) {
      if (values.email.trim().toLowerCase() === "dr.faroq@university.edu") {
        setRole("admin");
        localStorage.setItem("courseway-role", "admin");
        navigate("/admin");
      } else {
        setRole("student");
        localStorage.setItem("courseway-role", "student");
        navigate("/dashboard");
      }
    }
  };
  return (
    <main className="grid min-h-screen bg-[var(--white)] md:grid-cols-[650px_1fr] max-md:grid-cols-1">
      <WelcomePanel />
      <section className="mx-auto mt-[150px] w-[456px] max-md:mb-12 max-md:mt-10 max-md:w-[calc(100%-48px)]">
        <div className="text-sm font-bold text-[var(--navy)]">courseway / student portal</div>
        <h1 className="mb-1 mt-6 text-[32px] leading-[46px] tracking-[-0.8px] text-[var(--navy)] max-md:mt-2.5 max-md:text-[28px]">Welcome back</h1>
        <p className="mb-7 mt-0 text-sm text-[var(--muted)]">Sign in to manage your courses and schedule.</p>
        <form onSubmit={submit} noValidate>
          <Input id="email" label="University email" type="email" value={values.email} error={errors.email} onChange={(event) => setValues({ ...values, email: event.target.value })} />
          <Input id="password" label="Password" type="password" value={values.password} error={errors.password} onChange={(event) => setValues({ ...values, password: event.target.value })} />
          <button type="button" className="mb-8 ml-auto -mt-0.5 block w-fit border-0 bg-transparent p-0 text-[13px] font-semibold text-[var(--blue)]" onClick={() => showToast("Password reset instructions will be sent to your university email.")}>Forgot password?</button>
          <Button type="submit" className="w-full">Log in</Button>
        </form>
        <div className="mt-7 flex gap-2 text-[var(--muted)]"><span>New to courseway?</span><Link className="font-bold text-[var(--blue)]" to="/create">Create account</Link></div>
        <div className="mt-[38px] text-xs text-[var(--muted)]">Registration is open · November 2–20, 2026</div>
        <div className="mt-[248px] text-xs text-[var(--muted)] max-md:hidden">Need help? Contact student services.</div>
      </section>
    </main>
  );
}

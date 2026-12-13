import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import WelcomePanel from "../components/layout/WelcomePanel";
import Input from "../components/common/Input";
import Button from "../components/common/Button";
import { isValidEmail } from "../utils/validation";

export default function CreateAccount() {
  const navigate = useNavigate();
  const [values, setValues] = useState({ name: "Maya Bennett", email: "maya.bennett@university.edu", id: "20240128", password: "••••••••••••", confirm: "••••••••••••" });
  const [errors, setErrors] = useState({});
  const set = (key) => (event) => setValues({ ...values, [key]: event.target.value });
  const submit = () => {
    const next = {};
    if (!isValidEmail(values.email)) next.email = "Enter a valid university email.";
    if (values.password.length < 8 || !/\d/.test(values.password)) next.password = "Use 8+ characters, including a number.";
    if (values.confirm !== values.password) next.confirm = "Passwords do not match.";
    setErrors(next);
    if (!Object.keys(next).length) navigate("/dashboard");
  };
  return (
    <main className="grid min-h-screen bg-[var(--white)] md:grid-cols-[650px_1fr] max-md:grid-cols-1">
      <WelcomePanel />
      <section className="mx-auto mt-[46px] w-[456px] max-md:mb-12 max-md:mt-10 max-md:w-[calc(100%-48px)]">
        <div className="text-sm font-bold text-[var(--navy)]">courseway / student portal</div>
        <h1 className="mb-1 mt-6 text-[32px] leading-[46px] text-[var(--navy)]">Create your account</h1>
        <p className="mb-7 text-sm text-[var(--muted)]">Start planning your next semester.</p>
        <Input id="full-name" label="Full name" value={values.name} onChange={set("name")} />
        <Input id="create-email" label="University email" type="email" value={values.email} error={errors.email} onChange={set("email")} />
        <Input id="student-id" label="Student ID" value={values.id} onChange={set("id")} />
        <Input id="create-password" label="Password" type="password" value={values.password} error={errors.password} onChange={set("password")} />
        <Input id="confirm-password" label="Confirm password" type="password" value={values.confirm} error={errors.confirm} onChange={set("confirm")} />
        <div className="mb-2 text-xs text-[var(--muted)]">Use 8+ characters, including a number.</div>
        <p className="mb-5 text-xs text-[var(--muted)]">By continuing, you agree to the student portal terms.</p>
        <Button className="w-full" onClick={submit}>Create account</Button>
        <div className="mt-7 flex gap-2 text-[var(--muted)]"><span>Already have an account?</span><Link className="font-bold text-[var(--blue)]" to="/login">Log in</Link></div>
        <div className="mt-[38px] text-xs text-[var(--muted)] max-md:hidden">Need help? Contact student services.</div>
      </section>
    </main>
  );
}

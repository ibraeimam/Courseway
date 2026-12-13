import { useNavigate } from "react-router-dom";
import { useApp } from "../../context/AppContext";
import Button from "../common/Button";

export default function CourseCard({ course }) {
  const navigate = useNavigate();
  const { registered, setModal, registerCourse, showToast } = useApp();
  const isRegistered = registered.includes(course.title);
  const status = isRegistered ? "Registered" : course.state;
  const action = () => {
    if (course.title === "Operating Systems") navigate("/detail");
    else if (isRegistered) navigate("/courses");
    else if (status !== "Full") setModal({
      title: `Register for ${course.title}?`,
      copy: "This course will be added to your fall 2026 schedule.",
      confirmLabel: "Register course",
      onConfirm: () => { registerCourse(course.title); showToast(`${course.title} has been registered.`); },
    });
  };
  return (
    <article className="flex min-h-[320px] flex-col rounded-xl border border-[var(--border)] bg-[var(--white)] p-6 shadow-[0_4px_16px_rgba(20,43,79,0.05)]">
      <span className={`inline-flex w-fit items-center rounded-md px-[10px] py-1 text-xs font-bold ${status === "Registered" ? "bg-[var(--success-bg)] text-[var(--success-text)]" : status === "Full" ? "bg-[#fffbeb] text-[#92400e]" : "bg-[var(--soft)] text-[var(--blue)]"}`}>{status}</span>
      <div className="mt-4 text-xs font-bold text-[var(--muted)]">{course.code} · {course.credits} CREDITS</div>
      <h3 className="mb-2 mt-2 text-[20px] text-[var(--navy)]">{course.title}</h3>
      <p className="min-h-[42px] m-0 text-[var(--muted)] leading-[1.45]">{course.description}</p>
      <div className="mt-3 mb-1 text-[13px] text-[var(--slate)]">{course.schedule}</div>
      <p className="mb-[14px] mt-0 text-xs text-[var(--muted)]">{course.capacity}</p>
      <Button variant={status === "Registered" ? "secondary" : status === "Full" ? "disabled" : "primary"} className="mt-auto w-full" onClick={action} disabled={status === "Full"}>
        {status === "Registered" ? "View enrollment" : status === "Full" ? "Course full" : "Register course"}
      </Button>
    </article>
  );
}

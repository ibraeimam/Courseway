import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { courses } from "../data/courses";
import Button from "../components/common/Button";

export default function CourseDetails() {
  const navigate = useNavigate();
  const { registered, setModal, registerCourse, dropCourse, showToast } = useApp();
  const course = courses[0];
  const isRegistered = registered.includes(course.title);
  const action = () => {
    if (isRegistered) setModal({ title: `Drop ${course.title}?`, copy: "You’ll lose this seat and the course will be removed from your schedule.", confirmLabel: "Drop course", destructive: true, onConfirm: () => { dropCourse(course.title); showToast(`${course.title} was dropped.`); } });
    else setModal({ title: `Register for ${course.title}?`, copy: "This course will be added to your fall 2026 schedule.", confirmLabel: "Register course", onConfirm: () => { registerCourse(course.title); showToast(`${course.title} has been registered.`); } });
  };
  return (
    <div className="mx-auto mb-16 mt-8 w-[calc(100%-160px)] max-w-[1280px] max-xl:w-[calc(100%-48px)]">
      <header className="mb-7"><button className="mb-[30px] border-0 bg-transparent p-0 text-[var(--muted)]" onClick={() => navigate("/catalog")}>← Back to browse</button><div className="text-xs font-bold text-[var(--blue)]">COMPUTER SCIENCE / CS 301</div><h1 className="mb-2 mt-2 text-[36px] text-[var(--navy)] max-md:text-[28px]">Operating Systems</h1><p className="m-0 text-[var(--muted)]">3 credits · Undergraduate · Fall 2026</p></header>
      <div className="grid grid-cols-[816px_440px] gap-6 max-xl:grid-cols-[minmax(0,1fr)_440px] max-lg:grid-cols-1">
        <div>
          <section className="mb-6 rounded-xl border border-[var(--border)] bg-[var(--white)] p-6"><h2 className="mb-[18px] mt-0 text-[22px] text-[var(--navy)]">About this course</h2><p className="leading-[1.55] text-[var(--muted)]">Explore how modern operating systems manage hardware and software resources. Learn the principles behind processes, threads, memory, file systems, and concurrent applications.</p><h2 className="mb-[18px] mt-[54px] text-[22px] text-[var(--navy)]">What you’ll learn</h2><ul className="mt-[14px] pl-[18px] leading-8 text-[var(--muted)]"><li>Process scheduling and synchronization</li><li>Memory management and virtual memory</li><li>File systems and persistent storage</li><li>Practical concurrency and system design</li></ul></section>
          <section className="mb-6 rounded-xl border border-[var(--border)] bg-[var(--white)] p-6"><h2 className="mb-[18px] mt-0 text-[22px] text-[var(--navy)]">Schedule & location</h2><h3>Tuesday & Thursday</h3><p className="text-[var(--muted)]">14:00–15:30 · Science Building, Room 204</p><p className="text-[var(--muted)]">Instructor: Dr. Alex Morgan</p></section>
        </div>
        <aside className="h-fit rounded-xl border border-[var(--border)] bg-[var(--white)] p-6 max-lg:order-first"><span className={`inline-flex rounded-md px-[10px] py-1 text-xs font-bold ${isRegistered ? "bg-[var(--success-bg)] text-[var(--success-text)]" : "bg-[var(--soft)] text-[var(--blue)]"}`}>{isRegistered ? "Registered" : "Available"}</span><h2 className="mb-7 mt-[18px] text-[22px] text-[var(--navy)]">{isRegistered ? "You’re in. Make room for more." : "Make room for what’s next."}</h2><div className="mb-6 grid grid-cols-3"><div><strong className="block text-[32px] text-[var(--navy)]">60</strong><span className="text-xs text-[var(--muted)]">Capacity</span></div><div><strong className="block text-[32px] text-[var(--navy)]">{isRegistered ? 49 : 48}</strong><span className="text-xs text-[var(--muted)]">Registered</span></div><div><strong className="block text-[32px] text-[var(--navy)]">{isRegistered ? 11 : 12}</strong><span className="text-xs text-[var(--muted)]">Seats left</span></div></div><p className="mb-4 text-[var(--muted)]">Prerequisite: CS 201 (completed)</p><Button variant={isRegistered ? "secondary" : "primary"} className="w-full" onClick={action}>{isRegistered ? "Drop course" : "Register course"}</Button><p className="mt-5 text-center text-xs text-[var(--muted)]">No schedule conflicts with your courses.</p></aside>
      </div>
    </div>
  );
}

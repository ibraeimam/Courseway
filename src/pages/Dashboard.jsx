import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { courses } from "../data/courses";
import CourseCard from "../components/courses/CourseCard";

export default function Dashboard() {
  const { registered } = useApp();
  const credits = registered.reduce((sum, title) => sum + (courses.find((course) => course.title === title)?.credits || 0), 0);
  const stat = (label, value, helper) => <article className="h-[132px] rounded-xl border border-[var(--border)] bg-[var(--white)] px-6 py-4 shadow-[0_4px_16px_rgba(20,43,79,0.05)] max-md:px-5"><span className="text-[var(--muted)]">{label}</span><strong className="block text-[32px] leading-[44px] text-[var(--navy)]">{value}</strong><small className="text-xs text-[var(--muted)]">{helper}</small></article>;
  return (
    <div className="mx-auto mb-16 mt-8 w-[calc(100%-160px)] max-w-[1280px] max-xl:w-[calc(100%-48px)] max-md:mt-6">
      <section className="flex min-h-[180px] items-center justify-between rounded-xl bg-[var(--hero)] p-6 text-white max-md:block max-md:min-h-[248px]">
        <div><span className="text-[11px] font-bold tracking-[0.45px] text-[#93b4f8]">FALL 2026 / REGISTRATION OPEN</span><h1 className="mb-2 mt-[13px] text-[32px] leading-[46px] max-md:mt-2.5 max-md:text-[28px] max-md:leading-[38px]">Welcome back, Maya.</h1><p className="m-0 text-[#d6e4f8]">Your next semester is taking shape.</p></div>
        <Link className="flex min-h-12 w-[240px] items-center justify-center rounded-lg bg-[var(--blue)] px-5 text-sm font-bold text-white no-underline max-md:mt-11 max-md:w-full" to="/catalog">Browse courses</Link>
      </section>
      <section className="mt-6 grid grid-cols-4 gap-6 max-lg:grid-cols-2 max-md:gap-4">{stat("Available courses", "24", "Across 6 departments")}{stat("Enrolled courses", registered.length, "Your semester, in progress")}{stat("Registered credits", credits, "Recommended load: 12–18")}{stat("Registration closes", "Nov 20", "11 days left to plan")}</section>
      <section className="mt-10 grid grid-cols-[minmax(0,2fr)_412px] gap-6 max-[900px]:block">
        <div>
          <div className="mb-[18px] flex items-center justify-between"><h2 className="m-0 text-2xl text-[var(--navy)]">Find your next course</h2><Link className="font-bold text-[var(--blue)] no-underline" to="/catalog">View all courses →</Link></div>
          <div className="grid grid-cols-2 gap-6 max-[900px]:grid-cols-1">{[courses[0], courses[3]].map((course) => <CourseCard key={course.title} course={course} />)}</div>
        </div>
        <div className="grid gap-6 max-[900px]:mt-6">
          <Link className="rounded-xl border border-[var(--border)] bg-[var(--white)] p-5 px-6 text-[var(--navy)] no-underline shadow-[0_4px_16px_rgba(20,43,79,0.05)]" to="/schedule"><h3 className="mb-[14px] mt-0 text-lg">My schedule</h3><div className="text-[11px] font-bold text-[var(--muted)]">MONDAY, NOV 09</div><div className="mt-3 rounded-lg bg-[var(--soft)] px-4 py-3">{registered.includes("Data Structures") ? <><span className="text-xs text-[var(--blue)]">09:00–10:30 · CS 201</span><strong className="mt-2 block text-[var(--navy)]">Data Structures</strong></> : <span className="text-xs text-[var(--muted)]">No classes scheduled</span>}</div></Link>
          <div className="rounded-xl border border-[var(--border)] bg-[var(--white)] p-5 px-6 shadow-[0_4px_16px_rgba(20,43,79,0.05)]"><h3 className="mb-[14px] mt-0 text-lg text-[var(--navy)]">My courses</h3><div className="mt-3 grid gap-[14px]">{registered.length ? registered.map((title) => { const course = courses.find((item) => item.title === title); return <div key={title} className="text-[13px] text-[var(--slate)]">{course?.code} · {title}</div>; }) : <div className="text-[13px] text-[var(--muted)]">No enrolled courses</div>}</div><Link className="mt-[18px] block font-bold text-[var(--blue)] no-underline" to="/courses">View enrollments →</Link></div>
        </div>
      </section>
    </div>
  );
}

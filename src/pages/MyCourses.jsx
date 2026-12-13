import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { courses } from "../data/courses";
import Button from "../components/common/Button";

export default function MyCourses() {
  const { registered, setModal, dropCourse, showToast } = useApp();
  const enrolled = courses.filter((course) => registered.includes(course.title));
  const drop = (course) => setModal({ title: `Drop ${course.title}?`, copy: "You’ll lose this seat and the course will be removed from your schedule.", confirmLabel: "Drop course", destructive: true, onConfirm: () => { dropCourse(course.title); showToast(`${course.title} was dropped.`); } });
  return (
    <div className="mx-auto mb-16 mt-8 w-[92vw] max-w-[1280px]">
      <header><span className="mb-3 block text-[11px] font-bold tracking-[0.45px] text-[var(--blue)]">YOUR SEMESTER / FALL 2026</span><h1 className="mb-2 text-[32px] text-[var(--navy)]">My courses</h1><p className="text-[var(--muted)]">A little structure. A lot of possibility.</p></header>
      <section className="my-8 h-[88px] rounded-xl border border-[var(--border)] bg-[var(--white)] px-6 py-4"><h2 className="m-0 text-[var(--navy)]">{enrolled.length} enrolled courses</h2><p className="mt-[6px] text-[var(--muted)]">{enrolled.length * 3} credits · Registration open until November 20</p></section>
      {enrolled.length ? <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--white)] max-md:grid max-md:gap-4 max-md:border-0 max-md:bg-transparent">
        <div className="grid min-h-[52px] grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)_minmax(0,2fr)_minmax(0,0.8fr)_minmax(0,0.9fr)_minmax(0,0.7fr)] items-center gap-2 px-4 text-xs font-bold text-[var(--muted)] max-md:hidden"><span>CODE</span><span>COURSE</span><span>SCHEDULE</span><span>CREDITS</span><span>STATUS</span><span></span></div>
        {enrolled.map((course) => <div key={course.title} className="grid min-h-[70px] grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)_minmax(0,2fr)_minmax(0,0.8fr)_minmax(0,0.9fr)_minmax(0,0.7fr)] items-center gap-2 border-t border-[var(--border)] px-4 max-md:min-h-[292px] max-md:grid-cols-[1fr_auto] max-md:gap-2 max-md:rounded-xl max-md:border max-md:bg-[var(--white)] max-md:p-5"><strong className="min-w-0 text-[var(--navy)] max-md:col-span-2">{course.code}</strong><strong className="min-w-0 text-[var(--navy)] max-md:col-span-2">{course.title}</strong><span className="min-w-0 text-[var(--slate)] max-md:col-span-2">{course.schedule}</span><span className="min-w-0 text-[var(--slate)] max-md:col-span-2">{course.credits} credits</span><span className="w-fit rounded-md bg-[#ecfdf5] px-[10px] py-1 text-xs font-bold text-[#047857] max-md:col-span-2">Registered</span><Button variant="secondary" className="min-h-10 max-md:mt-3 max-md:col-span-2" onClick={() => drop(course)}>Drop</Button></div>)}
      </div> : <div className="rounded-xl border border-[var(--border)] bg-[var(--white)] p-6 text-center"><h2 className="text-[22px] text-[var(--navy)]">No enrolled courses</h2><p className="text-[var(--muted)]">You haven’t registered for any courses this semester.</p><Link className="inline-flex min-h-12 items-center rounded-lg bg-[var(--blue)] px-5 text-sm font-bold text-white no-underline" to="/catalog">Browse courses</Link></div>}
      <div className="mt-9 flex items-center justify-between text-[var(--muted)] max-md:block"><span>Changes to enrollment are reflected in your weekly schedule.</span><Link className="flex min-h-12 w-[240px] items-center justify-center rounded-lg bg-[var(--blue)] px-5 text-sm font-bold text-white no-underline max-md:mt-5 max-md:w-full" to="/schedule">View schedule</Link></div>
    </div>
  );
}

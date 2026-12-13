import { useState } from "react";
import { courses } from "../data/courses";
import { useApp } from "../context/AppContext";
import CourseCard from "../components/courses/CourseCard";
import Button from "../components/common/Button";

export default function CourseCatalog() {
  const { registered, showToast } = useApp();
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All departments");
  const query = search.trim().toLowerCase();
  const filtered = courses.filter((course) => (!query || `${course.title} ${course.code} ${course.department}`.toLowerCase().includes(query)) && (department === "All departments" || course.department === department));
  const clear = () => { setSearch(""); setDepartment("All departments"); };
  return (
    <div className="mx-auto mb-16 mt-8 w-[calc(100%-160px)] max-w-[1280px] max-xl:w-[calc(100%-48px)] max-md:mt-6">
      <header><span className="mb-3 block text-[11px] font-bold tracking-[0.45px] text-[var(--blue)]">COURSE CATALOG / FALL 2026</span><h1 className="mb-2 mt-0 text-[32px] text-[var(--navy)]">Browse courses</h1><p className="m-0 text-[var(--muted)]">Find the right courses for your next chapter.</p></header>
      <div className="my-8 grid grid-cols-[720px_220px_1fr] gap-6 max-lg:grid-cols-1 max-md:gap-3">
        <div className="relative"><span className="absolute left-4 top-[14px] text-[17px] text-[var(--muted)]">⌕</span><input className="h-[52px] w-full rounded-lg border border-[var(--border)] bg-[var(--white)] pl-[38px] pr-4 text-[var(--slate)] outline-none focus:border-[var(--blue)] focus:ring-[3px] focus:ring-blue-500/10" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search by course name or code" /></div>
        <select className="h-[52px] rounded-lg border border-[var(--border)] bg-[var(--white)] px-4 text-[var(--slate)] outline-none" value={department} onChange={(event) => setDepartment(event.target.value)} aria-label="Department"><option>All departments</option>{["Computer Science", "Economics", "Mathematics", "English"].map((item) => <option key={item}>{item}</option>)}</select>
      </div>
      <div className="mb-6 flex justify-between text-[13px] text-[var(--muted)] max-md:mt-5"><span>{filtered.length * 4} courses · {filtered.length ? "6" : "0"} departments</span><strong className="text-[var(--blue)]">{registered.length} enrolled · {registered.length * 3} credits</strong></div>
      {filtered.length ? <><div className="grid grid-cols-3 gap-6 max-lg:grid-cols-2 max-md:grid-cols-1">{filtered.map((course) => <CourseCard key={course.title} course={course} />)}</div><Button variant="secondary" className="mx-auto mt-6 w-[320px] max-md:w-full" onClick={() => showToast("All available courses are already shown.")}>Load 18 more courses</Button></> :
        <div className="rounded-xl border border-[var(--border)] bg-[var(--white)] p-6 text-center"><h2 className="mb-4 text-[22px] text-[var(--navy)]">No courses found</h2><p className="text-[var(--muted)]">Try another search or department.</p><Button variant="secondary" onClick={clear}>Clear filters</Button></div>}
    </div>
  );
}

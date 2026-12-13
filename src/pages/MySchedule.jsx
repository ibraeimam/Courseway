import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { courses } from "../data/courses";

function ClassBlock({ code, title, time }) {
  return <div className="absolute left-2 right-2 rounded-md border-l-[3px] border-[var(--blue)] bg-[var(--soft)] px-2 py-[10px] text-xs text-[var(--navy)]"><span>{code}</span><strong className="my-1 block">{title}</strong><span>{time}</span></div>;
}

export default function MySchedule() {
  const { registered } = useApp();
  const enrolled = courses.filter((course) => registered.includes(course.title));
  const dataStructures = registered.includes("Data Structures");
  const linearAlgebra = registered.includes("Linear Algebra");
  const academicWriting = registered.includes("Academic Writing");
  const dayContent = [
    null,
    null,
    dataStructures ? { code: "CS 201", title: "Data Structures", time: "9:00–10:30 AM", position: "absolute left-0 right-0 top-[100px]" } : null,
    linearAlgebra ? { code: "MATH 204", title: "Linear Algebra", time: "11:00 AM–12:30 PM", position: "absolute left-0 right-0 top-[300px]" } : null,
    dataStructures ? { code: "CS 201", title: "Data Structures", time: "9:00–10:30 AM", position: "absolute left-0 right-0 top-[100px]" } : null,
    linearAlgebra ? { code: "MATH 204", title: "Linear Algebra", time: "11:00 AM–12:30 PM", position: "absolute left-0 right-0 top-[300px]" } : null,
    academicWriting ? { code: "ENG 102", title: "Academic Writing", time: "10:00 AM–12:00 PM", position: "absolute left-0 right-0 top-[200px]" } : null,
  ];
  const days = ["SAT", "SUN", "MON", "TUE", "WED", "THU", "FRI"];
  const mobileDays = ["SATURDAY / NOV 07", "SUNDAY / NOV 08", "MONDAY / NOV 09", "TUESDAY / NOV 10", "WEDNESDAY / NOV 11", "THURSDAY / NOV 12", "FRIDAY / NOV 13"];
  return (
    <div className="mx-auto mb-16 mt-8 w-[calc(100%-160px)] max-w-[1280px] max-xl:w-[calc(100%-48px)]">
      <header className="mb-7"><span className="mb-3 block text-[11px] font-bold tracking-[0.45px] text-[var(--blue)]">YOUR WEEK / FALL 2026</span><h1 className="mb-2 text-[32px] text-[var(--navy)]">My schedule</h1><p className="text-[var(--muted)]">A balanced week starts with a clear view.</p></header>
      {enrolled.length ? <>
        <div className="timetable-grid h-[624px] overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--white)] max-md:hidden" style={{ display: "grid" }}>
          {days.map((day, index) => <div key={day} className="relative border-r border-[var(--border)] last:border-r-0"><div className="grid h-[52px] place-items-center border-b border-[var(--border)] text-xs font-bold text-[var(--muted)]">{day}</div>{dayContent[index] && <div className={dayContent[index].position}><ClassBlock code={dayContent[index].code} title={dayContent[index].title} time={dayContent[index].time} /></div>}</div>)}
        </div>
        <div className="hidden max-md:grid max-md:gap-5">{dayContent.map((content, index) => <section key={mobileDays[index]}><h3 className="text-xs text-[var(--muted)]">{mobileDays[index]}</h3>{content ? <div className="mt-2 rounded-md border-l-[3px] border-[var(--blue)] bg-[var(--soft)] p-4 text-xs text-[var(--navy)]"><span>{content.code}</span><strong className="my-1 block">{content.title}</strong><span>{content.time}</span></div> : <p className="text-[var(--muted)]">No classes</p>}</section>)}</div>
        <div className="mt-5 flex gap-12 text-xs text-[var(--muted)] max-md:grid max-md:gap-2">{enrolled.map((course) => <span key={course.title}>{course.code} · {course.title}</span>)}</div>
      </> : <div className="rounded-xl border border-[var(--border)] bg-[var(--white)] p-6 text-center"><h2 className="text-[22px] text-[var(--navy)]">No schedule</h2><p className="text-[var(--muted)]">Your weekly timetable will appear after you register for courses.</p><Link className="inline-flex min-h-12 items-center rounded-lg bg-[var(--blue)] px-5 text-sm font-bold text-white no-underline" to="/catalog">Browse courses</Link></div>}
    </div>
  );
}

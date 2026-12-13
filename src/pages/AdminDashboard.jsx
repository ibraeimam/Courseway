import { useMemo, useState } from "react";
import { Plus, Search } from "lucide-react";
import Button from "../components/common/Button";
import { useApp } from "../context/AppContext";

const initialEnrollments = [
  { student: "Maya Bennett", id: "20240128", course: "Data Structures", code: "CS 201" },
  { student: "Jordan Lee", id: "20240216", course: "Operating Systems", code: "CS 301" },
  { student: "Avery Morgan", id: "20240307", course: "Linear Algebra", code: "MATH 204" },
  { student: "Riley Chen", id: "20240482", course: "Academic Writing", code: "ENG 102" },
  { student: "Sofia Patel", id: "20240531", course: "Human–Computer Interaction", code: "CS 305" },
  { student: "Noah Williams", id: "20240614", course: "Principles of Economics", code: "ECON 101" },
  { student: "Emma Davis", id: "20240722", course: "Operating Systems", code: "CS 301" },
  { student: "Liam Garcia", id: "20240843", course: "Data Structures", code: "CS 201" },
];

export default function AdminDashboard() {
  const { setModal, showToast, addCatalogCourse } = useApp();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All courses");
  const [page, setPage] = useState(1);
  const [enrollments, setEnrollments] = useState(initialEnrollments);
  const [addCourseOpen, setAddCourseOpen] = useState(false);
  const [courseForm, setCourseForm] = useState({
    name: "",
    code: "",
    department: "",
    instructor: "",
    credits: "",
    capacity: "",
    days: "",
    time: "",
    description: "",
  });
  const [courseErrors, setCourseErrors] = useState({});

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return enrollments.filter((item) =>
      (filter === "All courses" || item.course === filter) &&
      (!query || `${item.student} ${item.id} ${item.course} ${item.code}`.toLowerCase().includes(query))
    );
  }, [search, filter, enrollments]);

  const visible = filtered.slice((page - 1) * 4, page * 4);
  const totalPages = Math.max(1, Math.ceil(filtered.length / 4));

  const removeEnrollment = (item) => {
    const pronoun = item.student === "Maya Bennett" ? "her" : "their";
    setModal({
      title: "Remove this enrollment?",
      copy: `${item.student} (ID ${item.id}) will be removed from ${item.course} (${item.code}). This frees one seat and removes the course from ${pronoun} schedule.`,
      detail: "The course and all other enrollments stay in the catalog.",
      confirmLabel: "Remove enrollment",
      keepLabel: "Keep enrollment",
      destructive: true,
      onConfirm: () => {
        setEnrollments((current) => current.filter((entry) => !(entry.id === item.id && entry.course === item.course)));
        showToast(`${item.student} was removed from ${item.course}.`);
      },
    });
  };

  const addCourse = () => {
    setCourseErrors({});
    setAddCourseOpen(true);
  };

  const updateCourseField = (field) => (event) => {
    setCourseForm((current) => ({ ...current, [field]: event.target.value }));
  };

  const submitCourse = (event) => {
    event.preventDefault();
    const required = ["name", "code", "department", "instructor", "credits", "capacity", "days", "time"];
    const nextErrors = {};
    required.forEach((field) => {
      if (!courseForm[field].trim()) nextErrors[field] = "This field is required.";
    });
    setCourseErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    addCatalogCourse({
      title: courseForm.name,
      code: courseForm.code,
      credits: Number(courseForm.credits) || 3,
      department: courseForm.department,
      state: "Available",
      schedule: `${courseForm.days} · ${courseForm.time}`,
      capacity: `${courseForm.capacity} capacity · 0 registered · ${courseForm.capacity} seats`,
      description: courseForm.description || `Explore ${courseForm.name} with ${courseForm.instructor}.`,
    });
    setAddCourseOpen(false);
    setCourseForm({
      name: "",
      code: "",
      department: "",
      instructor: "",
      credits: "",
      capacity: "",
      days: "",
      time: "",
      description: "",
    });
    showToast(`${courseForm.name} was added to the Fall 2026 catalog.`);
  };

  return (
    <>
    {addCourseOpen && (
      <div className="fixed inset-0 z-50 grid place-items-center bg-slate-900/40 p-5" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && setAddCourseOpen(false)}>
        <form onSubmit={submitCourse} noValidate className="max-h-[calc(100vh-40px)] w-[920px] overflow-y-auto rounded-xl bg-[var(--white)] px-8 pb-5 pt-9 shadow-2xl max-md:w-full max-md:px-5">
          <h2 className="m-0 text-[28px] leading-[34px] text-[var(--navy)]">Add course</h2>
          <p className="mb-6 mt-3 text-sm text-[var(--muted)]">Create a course in the Fall 2026 catalog. All fields are required unless marked optional.</p>
          <div className="grid grid-cols-2 gap-x-8 gap-y-4 max-md:grid-cols-1">
            {[
              ["name", "Course name", "e.g. Database Systems"],
              ["code", "Course code", "e.g. CS 322"],
              ["department", "Department", "e.g. Computer Science"],
              ["instructor", "Instructor", "e.g. Dr. Elena Park"],
              ["credits", "Credits", "e.g. 3"],
              ["capacity", "Seat capacity", "e.g. 40"],
              ["days", "Meeting days", "e.g. Mon, Wed"],
              ["time", "Meeting time", "e.g. 13:00–14:30"],
            ].map(([field, label, placeholder]) => (
              <div key={field} className="grid gap-2">
                <label htmlFor={`course-${field}`} className="text-sm font-bold text-[var(--navy)]">{label}</label>
                <input
                  id={`course-${field}`}
                  value={courseForm[field]}
                  onChange={updateCourseField(field)}
                  placeholder={placeholder}
                  className={`h-[52px] rounded-lg border bg-[var(--white)] px-4 text-sm text-[var(--slate)] outline-none ${courseErrors[field] ? "border-red-600" : "border-[var(--border)]"} focus:border-[var(--blue)]`}
                />
              </div>
            ))}
            <div className="col-span-2 grid gap-2 max-md:col-span-1">
              <label htmlFor="course-description" className="text-sm font-bold text-[var(--navy)]">Description (optional)</label>
              <textarea
                id="course-description"
                value={courseForm.description}
                onChange={updateCourseField("description")}
                placeholder="Briefly describe what students will learn."
                rows={3}
                className="resize-none rounded-lg border border-[var(--border)] bg-[var(--white)] px-4 py-3 text-sm text-[var(--slate)] outline-none focus:border-[var(--blue)]"
              />
            </div>
          </div>
          <div className="mt-5 flex justify-end gap-3">
            <button type="button" onClick={() => setAddCourseOpen(false)} className="h-[50px] w-[118px] rounded-lg border border-[var(--border)] bg-[var(--white)] text-sm font-bold text-[var(--blue)]">Cancel</button>
            <button type="submit" className="h-[50px] w-[182px] rounded-lg border border-transparent bg-[var(--blue)] text-sm font-bold text-white">Add course</button>
          </div>
        </form>
      </div>
    )}
    <div className="min-h-[calc(100vh-88px)] bg-[var(--bg)] px-[80px] pb-16 pt-8 max-[900px]:px-6">
      <div className="mx-auto max-w-[1280px]">
        <section className="flex min-h-[180px] items-center justify-between rounded-xl bg-[var(--hero)] px-6 text-white shadow-[0_4px_16px_rgba(20,43,79,0.05)] max-md:min-h-[220px] max-md:flex-col max-md:items-start max-md:justify-center max-md:gap-8">
          <div>
            <span className="text-[11px] font-bold tracking-[0.45px] text-[#93b4f8]">FALL 2026 / ADMINISTRATION</span>
            <h1 className="mb-2 mt-[13px] text-[32px] leading-[46px] max-md:text-[28px] max-md:leading-[38px]">Admin dashboard</h1>
            <p className="m-0 text-[#d6e4f8]">Add courses to the catalog and manage student enrollments.</p>
          </div>
          <Button className="h-[50px] min-h-[50px] w-[178px] gap-2 border border-white/10 bg-[#3766bc]" onClick={addCourse}><Plus size={17} /> Add course</Button>
        </section>

        <section className="mt-6 grid grid-cols-4 gap-6 max-lg:grid-cols-2 max-md:grid-cols-2 max-md:gap-4">
          {[
            ["Courses in catalog", "24", "Across 6 departments"],
            ["Active enrollments", "128", "Fall 2026 semester"],
            ["Students enrolled", "86", "With at least one course"],
            ["Registration closes", "Nov 20", "Fall 2026 deadline"],
          ].map(([label, value, helper]) => (
            <article key={label} className="h-[128px] rounded-xl border border-[var(--border)] bg-[var(--white)] px-6 py-4 shadow-[0_4px_16px_rgba(20,43,79,0.05)] max-md:h-[132px] max-md:px-4">
              <span className="text-sm text-[var(--muted)]">{label}</span>
              <strong className="mt-3 block text-[32px] leading-[38px] text-[var(--navy)]">{value}</strong>
              <small className="text-xs text-[var(--muted)]">{helper}</small>
            </article>
          ))}
        </section>

        <section className="mt-8">
          <h2 className="m-0 text-[24px] text-[var(--navy)]">Student enrollments</h2>
          <p className="mb-5 mt-2 text-[var(--muted)]">Find a student or course, then remove an individual enrollment.</p>
          <div className="mb-5 flex items-center gap-4 max-md:flex-col max-md:items-stretch">
            <div className="relative w-[576px] max-md:w-full">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--muted)]" size={16} />
              <input
                value={search}
                onChange={(event) => { setSearch(event.target.value); setPage(1); }}
                placeholder="Search by student, ID, course name, or code"
                className="h-[50px] w-full rounded-lg border border-[var(--border)] bg-[var(--white)] pl-10 pr-4 text-sm text-[var(--slate)] outline-none focus:border-[var(--blue)]"
              />
            </div>
            <select
              value={filter}
              onChange={(event) => { setFilter(event.target.value); setPage(1); }}
              className="h-[50px] w-[150px] rounded-lg border border-[var(--border)] bg-[var(--white)] px-4 text-sm text-[var(--slate)] outline-none max-md:w-full"
            >
              <option>All courses</option>
              {[...new Set(enrollments.map((item) => item.course))].map((course) => <option key={course}>{course}</option>)}
            </select>
          </div>

          <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--white)]">
            <div className="grid h-[48px] grid-cols-[1.1fr_1fr_1.3fr_0.9fr_0.9fr_1.1fr] items-center border-b border-[var(--border)] px-6 text-xs text-[var(--muted)] max-md:hidden">
              <span>Student</span><span>Student ID</span><span>Course</span><span>Code</span><span>Status</span><span className="text-right">Action</span>
            </div>
            {visible.length ? visible.map((item) => (
              <div key={`${item.id}-${item.course}`} className="grid min-h-[58px] grid-cols-[1.1fr_1fr_1.3fr_0.9fr_0.9fr_1.1fr] items-center border-b border-[var(--border)] px-6 text-sm last:border-b-0 max-md:grid-cols-2 max-md:gap-2 max-md:px-4 max-md:py-4">
                <strong className="text-[var(--navy)]">{item.student}</strong>
                <span className="text-[var(--muted)]">{item.id}</span>
                <strong className="text-[var(--navy)]">{item.course}</strong>
                <span className="text-[var(--muted)]">{item.code}</span>
                <span className="w-fit rounded-md bg-[var(--success-bg)] px-2 py-1 text-xs font-semibold text-[var(--success-text)]">Registered</span>
                <div className="text-right max-md:col-span-2"><button className="h-[42px] rounded-lg border border-[var(--border)] bg-[var(--danger-bg)] px-4 text-sm font-bold text-[var(--danger-text)]" onClick={() => removeEnrollment(item)}>Remove enrollment</button></div>
              </div>
            )) : <div className="p-8 text-center text-[var(--muted)]">No enrollments found.</div>}
            <div className="flex h-[52px] items-center justify-between px-6 text-xs text-[var(--muted)]">
              <span>Showing {filtered.length ? (page - 1) * 4 + 1 : 0}-{Math.min(page * 4, filtered.length)} of {filtered.length} enrollments</span>
              <div className="flex items-center gap-2">
                <button disabled={page === 1} onClick={() => setPage((value) => Math.max(1, value - 1))} className="h-9 rounded-lg border border-[var(--border)] bg-[var(--white)] px-4 disabled:cursor-not-allowed disabled:opacity-60">Previous</button>
                <span>{page} / {totalPages}</span>
                <button disabled={page === totalPages} onClick={() => setPage((value) => Math.min(totalPages, value + 1))} className="h-9 rounded-lg border border-[var(--border)] bg-[var(--white)] px-4 text-[var(--blue)] disabled:cursor-not-allowed disabled:opacity-60">Next</button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
    </>
  );
}

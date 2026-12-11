import { useEffect, useState } from "react";
import {
  Routes,
  Route,
  Navigate,
  NavLink,
  useNavigate,
  useLocation,
} from "react-router-dom";
import {
  GraduationCap,
  LayoutDashboard,
  Users,
  UserRound,
  Building2,
  LogOut,
  Menu,
  X,
  Search,
  Plus,
  Pencil,
  Trash2,
  ChevronLeft,
  ChevronRight,
  SlidersHorizontal,
  BookOpen,
  Mail,
  Phone,
  Briefcase,
  LockKeyhole,
} from "lucide-react";
import api from "./api";

const money = (n) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(n || 0);
function useAuth() {
  const [admin, setAdmin] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("campus_admin") || "null");
    } catch {
      return null;
    }
  });
  const login = (data) => {
    localStorage.setItem("campus_token", data.token);
    localStorage.setItem("campus_admin", JSON.stringify(data.admin));
    setAdmin(data.admin);
  };
  const logout = () => {
    localStorage.removeItem("campus_token");
    localStorage.removeItem("campus_admin");
    setAdmin(null);
  };
  return { admin, login, logout };
}
function App() {
  const auth = useAuth();
  return (
    <Routes>
      <Route
        path="/login"
        element={
          auth.admin ? (
            <Navigate to="/" />
          ) : (
            <AuthPage mode="login" onAuth={auth.login} />
          )
        }
      />
      <Route
        path="/register"
        element={
          auth.admin ? (
            <Navigate to="/" />
          ) : (
            <AuthPage mode="register" onAuth={auth.login} />
          )
        }
      />
      <Route
        path="/*"
        element={
          auth.admin ? <Shell auth={auth} /> : <Navigate to="/login" replace />
        }
      />
    </Routes>
  );
}
function AuthPage({ mode, onAuth }) {
  const [form, setForm] = useState({ name: "", email: "", password: "" }),
    [error, setError] = useState(""),
    [busy, setBusy] = useState(false);
  const nav = useNavigate();
  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setBusy(true);
    try {
      const { data } = await api.post(`/auth/${mode}`, form);
      onAuth(data);
      nav("/");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to connect to the server. Check the backend and MongoDB.",
      );
    } finally {
      setBusy(false);
    }
  };
  return (
    <div className="auth-layout">
      <div className="auth-art">
        <div className="brand brand-light">
          <span className="brand-mark">
            <GraduationCap size={22} />
          </span>{" "}
          CampusFlow
        </div>
        <div className="art-copy">
          <span className="eyebrow">COLLEGE ADMINISTRATION</span>
          <h1>
            One campus.
            <br />
            Every possibility.
          </h1>
          <p>
            A simpler way to manage your students, faculty and campus
            operations.
          </p>
        </div>
        <div className="art-bottom">
          Organize better. Focus on what matters.
        </div>
      </div>
      <div className="auth-panel">
        <div className="auth-card">
          <div className="brand">
            <span className="brand-mark">
              <GraduationCap size={22} />
            </span>{" "}
            CampusFlow
          </div>
          <span className="eyebrow">
            {mode === "login" ? "WELCOME BACK" : "GET STARTED"}
          </span>
          <h2>
            {mode === "login"
              ? "Sign in to your account"
              : "Create admin account"}
          </h2>
          <p className="muted">
            {mode === "login"
              ? "Enter your details to continue to your workspace."
              : "Set up your college administration workspace."}
          </p>
          <form onSubmit={submit} className="stack-form">
            {mode === "register" && (
              <label>
                Full name
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                />
              </label>
            )}
            <label>
              Email address
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="admin@college.edu"
              />
            </label>
            <label>
              Password
              <input
                type="password"
                required
                minLength="6"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="At least 6 characters"
              />
            </label>
            {error && <div className="error">{error}</div>}
            <button className="btn primary full" disabled={busy}>
              {busy
                ? "Please wait..."
                : mode === "login"
                  ? "Sign in"
                  : "Create account"}
            </button>
          </form>
          <p className="switch-auth">
            {mode === "login"
              ? "New to CampusFlow?"
              : "Already have an account?"}{" "}
            <a href={mode === "login" ? "/register" : "/login"}>
              {mode === "login" ? "Create an account" : "Sign in"}
            </a>
          </p>
          <p className="fine-print">
            <LockKeyhole size={13} /> Secure admin access
          </p>
        </div>
      </div>
    </div>
  );
}
function Shell({ auth }) {
  const [mobile, setMobile] = useState(false),
    loc = useLocation(),
    nav = useNavigate();
  const links = [
    { to: "/", label: "Overview", icon: LayoutDashboard },
    { to: "/students", label: "Students", icon: Users },
    { to: "/faculty", label: "Faculty", icon: UserRound },
    { to: "/departments", label: "Departments", icon: Building2 },
  ];
  const title = links.find((x) => x.to === loc.pathname)?.label || "Overview";
  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobile ? "open" : ""}`}>
        <div className="brand">
          <span className="brand-mark">
            <GraduationCap size={22} />
          </span>{" "}
          CampusFlow
        </div>
        <div className="side-caption">WORKSPACE</div>
        <nav>
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              onClick={() => setMobile(false)}
            >
              <l.icon size={18} />
              {l.label}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="side-profile">
            <div className="avatar">
              {auth.admin?.name?.[0]?.toUpperCase() || "A"}
            </div>
            <div>
              <strong>{auth.admin?.name}</strong>
              <small>Administrator</small>
            </div>
          </div>
          <button
            className="logout"
            onClick={() => {
              auth.logout();
              nav("/login");
            }}
          >
            <LogOut size={17} /> Sign out
          </button>
        </div>
      </aside>
      <main className="main-area">
        <header className="topbar">
          <button className="mobile-menu" onClick={() => setMobile(!mobile)}>
            {mobile ? <X /> : <Menu />}
          </button>
          <div>
            <div className="crumb">
              Workspace / <strong>{title}</strong>
            </div>
            <h2>{title}</h2>
          </div>
          <div className="top-user">
            <div className="avatar">
              {auth.admin?.name?.[0]?.toUpperCase() || "A"}
            </div>
            <div>
              <strong>{auth.admin?.name}</strong>
              <small>Admin</small>
            </div>
          </div>
        </header>
        <div className="page-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/students" element={<Records type="students" />} />
            <Route path="/faculty" element={<Records type="faculty" />} />
            <Route path="/departments" element={<Departments />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}
function Dashboard() {
  const [data, setData] = useState(null),
    [error, setError] = useState("");
  useEffect(() => {
    api
      .get("/dashboard/stats")
      .then((r) => setData(r.data))
      .catch((e) =>
        setError(e.response?.data?.message || "Could not load dashboard."),
      );
  }, []);
  return (
    <>
      <div className="welcome-row">
        <div>
          <span className="eyebrow">CAMPUS AT A GLANCE</span>
          <h1>
            Good day, administrator <span>✦</span>
          </h1>
          <p className="muted">
            Here’s what’s happening across your college today.
          </p>
        </div>
        <div className="date-chip">
          <BookOpen size={16} /> Academic workspace
        </div>
      </div>
      {error && <div className="error">{error}</div>}
      <div className="stats-grid">
        <Stat
          icon={Users}
          label="Total students"
          value={data?.students ?? "—"}
          note="Registered students"
          tone="green"
        />
        <Stat
          icon={UserRound}
          label="Faculty members"
          value={data?.faculty ?? "—"}
          note="Teaching staff"
          tone="blue"
        />
        <Stat
          icon={Building2}
          label="Departments"
          value={data?.departments ?? "—"}
          note="Active departments"
          tone="purple"
        />
      </div>
      <div className="content-grid">
        <section className="panel">
          <div className="panel-head">
            <div>
              <h3>Recently added students</h3>
              <p className="muted">Latest student records in your college</p>
            </div>
            <a href="/students">View all →</a>
          </div>
          {data?.recentStudents?.length ? (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>STUDENT</th>
                    <th>STUDENT ID</th>
                    <th>DEPARTMENT</th>
                    <th>YEAR</th>
                  </tr>
                </thead>
                <tbody>
                  {data.recentStudents.map((s) => (
                    <tr key={s._id}>
                      <td>
                        <strong>{s.name}</strong>
                      </td>
                      <td>{s.studentId}</td>
                      <td>{s.department}</td>
                      <td>Year {s.year}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <Empty text="No student records yet. Add your first student from Students." />
          )}
        </section>
        <section className="panel quick-panel">
          <h3>Quick actions</h3>
          <p className="muted">Manage your college records</p>
          <a className="quick-link" href="/students">
            <span className="quick-icon">
              <Users size={18} />
            </span>
            <span>
              <strong>Manage students</strong>
              <small>Add, edit or search students</small>
            </span>
            <Plus size={17} />
          </a>
          <a className="quick-link" href="/faculty">
            <span className="quick-icon blue">
              <UserRound size={18} />
            </span>
            <span>
              <strong>Manage faculty</strong>
              <small>Maintain faculty information</small>
            </span>
            <Plus size={17} />
          </a>
          <a className="quick-link" href="/departments">
            <span className="quick-icon purple">
              <Building2 size={18} />
            </span>
            <span>
              <strong>View departments</strong>
              <small>Explore department summary</small>
            </span>
            <ChevronRight size={17} />
          </a>
        </section>
      </div>
    </>
  );
}
function Stat({ icon: Icon, label, value, note, tone }) {
  return (
    <div className="stat-card">
      <div className={`stat-icon ${tone}`}>
        <Icon size={20} />
      </div>
      <div className="stat-label">{label}</div>
      <div className="stat-value">{value}</div>
      <div className="stat-note">{note}</div>
    </div>
  );
}
function Empty({ text }) {
  return (
    <div className="empty">
      <div className="empty-icon">
        <BookOpen size={22} />
      </div>
      <strong>Nothing here yet</strong>
      <p>{text}</p>
    </div>
  );
}
const studentFields = [
  ["studentId", "Student ID"],
  ["name", "Full name"],
  ["email", "Email"],
  ["phone", "Phone"],
  ["department", "Department"],
  ["year", "Year"],
  ["section", "Section"],
  ["address", "Address"],
];
const facultyFields = [
  ["facultyId", "Faculty ID"],
  ["name", "Full name"],
  ["email", "Email"],
  ["phone", "Phone"],
  ["department", "Department"],
  ["designation", "Designation"],
  ["experience", "Experience (years)"],
  ["salary", "Salary (₹)"],
];
const initial = (type) =>
  type === "students"
    ? {
        studentId: "",
        name: "",
        email: "",
        phone: "",
        department: "Computer Science",
        year: 1,
        section: "A",
        address: "",
      }
    : {
        facultyId: "",
        name: "",
        email: "",
        phone: "",
        department: "Computer Science",
        designation: "Assistant Professor",
        experience: 0,
        salary: 0,
      };
function Records({ type }) {
  const isStudent = type === "students",
    fields = isStudent ? studentFields : facultyFields,
    endpoint = isStudent ? "/students" : "/faculty",
    noun = isStudent ? "student" : "faculty member";
  const [items, setItems] = useState([]),
    [meta, setMeta] = useState({ page: 1, pages: 1, total: 0 }),
    [q, setQ] = useState(""),
    [department, setDepartment] = useState(""),
    [year, setYear] = useState(""),
    [sortBy, setSortBy] = useState("createdAt"),
    [order, setOrder] = useState("desc"),
    [minRange, setMinRange] = useState(""),
    [maxRange, setMaxRange] = useState(""),
    [modal, setModal] = useState(false),
    [editing, setEditing] = useState(null),
    [form, setForm] = useState(initial(type)),
    [error, setError] = useState(""),
    [loading, setLoading] = useState(true);
  const load = async (page = 1) => {
    setLoading(true);
    try {
      const params = { q, department, sortBy, order, page, limit: 8 };
      if (isStudent && year) params.year = year;
      if (!isStudent) {
        if (minRange !== "") params.minExperience = minRange;
        if (maxRange !== "") params.maxExperience = maxRange;
      }
      const { data } = await api.get(endpoint, { params });
      setItems(data.items);
      setMeta(data);
    } catch (e) {
      setError(e.response?.data?.message || "Unable to load records.");
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    const timer = setTimeout(() => load(1), 250);
    return () => clearTimeout(timer);
  }, [q, department, year, sortBy, order, minRange, maxRange, type]);
  const openNew = () => {
    setEditing(null);
    setForm(initial(type));
    setError("");
    setModal(true);
  };
  const openEdit = (item) => {
    setEditing(item);
    setForm(Object.fromEntries(fields.map(([k]) => [k, item[k] ?? ""])));
    setError("");
    setModal(true);
  };
  const save = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const payload = { ...form };
      if (isStudent) payload.year = Number(payload.year);
      else {
        payload.experience = Number(payload.experience);
        payload.salary = Number(payload.salary);
      }
      if (editing) await api.put(`${endpoint}/${editing._id}`, payload);
      else await api.post(endpoint, payload);
      setModal(false);
      load(meta.page);
    } catch (err) {
      setError(err.response?.data?.message || "Could not save record.");
    }
  };
  const remove = async (item) => {
    if (!confirm(`Delete ${item.name}? This cannot be undone.`)) return;
    try {
      await api.delete(`${endpoint}/${item._id}`);
      load(meta.page);
    } catch (e) {
      setError(e.response?.data?.message || "Could not delete record.");
    }
  };
  const departments = [
    "Computer Science",
    "Information Technology",
    "Electronics",
    "Electrical",
    "Mechanical",
    "Civil",
    "Business Administration",
    "Mathematics",
    "Physics",
  ];
  return (
    <>
      <div className="list-heading">
        <div>
          <span className="eyebrow">RECORD DIRECTORY</span>
          <h1>{isStudent ? "Student management" : "Faculty management"}</h1>
          <p className="muted">
            Create, update and organize your {isStudent ? "student" : "faculty"}{" "}
            records.
          </p>
        </div>
        <button className="btn primary" onClick={openNew}>
          <Plus size={17} /> Add {isStudent ? "student" : "faculty"}
        </button>
      </div>
      <section className="panel records-panel">
        <div className="toolbar">
          <div className="searchbox">
            <Search size={17} />
            <input
              placeholder={`Search by name, ID, email or department...`}
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
          </div>
          <div className="filter-control">
            <SlidersHorizontal size={16} />
            <select
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
            >
              <option value="">All departments</option>
              {departments.map((d) => (
                <option key={d}>{d}</option>
              ))}
            </select>
          </div>
          {isStudent ? (
            <select
              className="select-control"
              value={year}
              onChange={(e) => setYear(e.target.value)}
            >
              <option value="">All years</option>
              {[1, 2, 3, 4, 5, 6].map((y) => (
                <option key={y} value={y}>
                  Year {y}
                </option>
              ))}
            </select>
          ) : (
            <div className="range-control">
              <span>Experience</span>
              <input
                type="number"
                min="0"
                placeholder="Min"
                value={minRange}
                onChange={(e) => setMinRange(e.target.value)}
              />
              <span>to</span>
              <input
                type="number"
                min="0"
                placeholder="Max"
                value={maxRange}
                onChange={(e) => setMaxRange(e.target.value)}
              />
            </div>
          )}
          <select
            className="select-control"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="createdAt">Date added</option>
            <option value="name">Name</option>
            <option value={isStudent ? "studentId" : "facultyId"}>ID</option>
            <option value="department">Department</option>
            {!isStudent && <option value="experience">Experience</option>}
          </select>
          <button
            className="sort-btn"
            title="Toggle sort order"
            onClick={() => setOrder(order === "asc" ? "desc" : "asc")}
          >
            {order === "asc" ? "↑ Asc" : "↓ Desc"}
          </button>
        </div>
        {error && !modal && <div className="error inline-error">{error}</div>}
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                {fields.slice(0, isStudent ? 6 : 7).map(([k, label]) => (
                  <th key={k}>{label.toUpperCase()}</th>
                ))}
                <th>ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="9" className="center muted">
                    Loading records...
                  </td>
                </tr>
              ) : items.length === 0 ? (
                <tr>
                  <td colSpan="9" className="center muted">
                    No matching records found.
                  </td>
                </tr>
              ) : (
                items.map((item) => (
                  <tr key={item._id}>
                    {fields.slice(0, isStudent ? 6 : 7).map(([k]) => (
                      <td key={k}>
                        {k === "email" ? (
                          <span className="email-cell">{item[k]}</span>
                        ) : k === "year" ? (
                          `Year ${item[k]}`
                        ) : k === "salary" ? (
                          money(item[k])
                        ) : (
                          item[k]
                        )}
                      </td>
                    ))}
                    <td>
                      <div className="actions">
                        <button
                          className="icon-btn"
                          title="Edit"
                          onClick={() => openEdit(item)}
                        >
                          <Pencil size={16} />
                        </button>
                        <button
                          className="icon-btn danger"
                          title="Delete"
                          onClick={() => remove(item)}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <div className="table-footer">
          <span>
            Showing {items.length ? (meta.page - 1) * meta.limit + 1 : 0}–
            {Math.min(meta.page * meta.limit, meta.total)} of {meta.total}{" "}
            records
          </span>
          <div className="pagination">
            <button
              disabled={meta.page <= 1}
              onClick={() => load(meta.page - 1)}
            >
              <ChevronLeft size={16} />
            </button>
            <span>
              Page {meta.page} of {Math.max(meta.pages, 1)}
            </span>
            <button
              disabled={meta.page >= meta.pages}
              onClick={() => load(meta.page + 1)}
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </section>
      {modal && (
        <div
          className="modal-backdrop"
          onMouseDown={(e) => e.target === e.currentTarget && setModal(false)}
        >
          <div className="modal">
            <div className="modal-head">
              <div>
                <span className="eyebrow">
                  {editing ? "UPDATE RECORD" : "NEW RECORD"}
                </span>
                <h2>
                  {editing ? "Edit" : "Add"} {noun}
                </h2>
              </div>
              <button className="icon-btn" onClick={() => setModal(false)}>
                <X />
              </button>
            </div>
            <form onSubmit={save}>
              <div className="form-grid">
                {fields.map(([key, label]) => (
                  <label
                    key={key}
                    className={key === "address" ? "span-two" : ""}
                  >
                    {label}
                    {key === "department" ? (
                      <select
                        required
                        value={form[key]}
                        onChange={(e) =>
                          setForm({ ...form, [key]: e.target.value })
                        }
                      >
                        {departments.map((d) => (
                          <option key={d}>{d}</option>
                        ))}
                      </select>
                    ) : key === "year" ? (
                      <select
                        required
                        value={form[key]}
                        onChange={(e) =>
                          setForm({ ...form, [key]: e.target.value })
                        }
                      >
                        {[1, 2, 3, 4, 5, 6].map((y) => (
                          <option key={y} value={y}>
                            Year {y}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <input
                        required={key !== "address"}
                        type={
                          ["experience", "salary"].includes(key)
                            ? "number"
                            : "text"
                        }
                        min={
                          ["experience", "salary"].includes(key)
                            ? "0"
                            : undefined
                        }
                        value={form[key]}
                        onChange={(e) =>
                          setForm({ ...form, [key]: e.target.value })
                        }
                        placeholder={`Enter ${label.toLowerCase()}`}
                      />
                    )}
                  </label>
                ))}
              </div>
              {error && <div className="error">{error}</div>}
              <div className="modal-actions">
                <button
                  type="button"
                  className="btn secondary"
                  onClick={() => setModal(false)}
                >
                  Cancel
                </button>
                <button className="btn primary">
                  {editing ? "Save changes" : "Create record"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
function Departments() {
  const [items, setItems] = useState([]),
    [error, setError] = useState("");
  useEffect(() => {
    api
      .get("/departments")
      .then((r) => setItems(r.data))
      .catch((e) =>
        setError(e.response?.data?.message || "Could not load departments."),
      );
  }, []);
  return (
    <>
      <div className="list-heading">
        <div>
          <span className="eyebrow">ACADEMIC STRUCTURE</span>
          <h1>Departments</h1>
          <p className="muted">
            A combined view of student and faculty distribution.
          </p>
        </div>
      </div>
      {error && <div className="error">{error}</div>}
      <div className="department-grid">
        {items.map((d, i) => (
          <div className="department-card" key={d.department}>
            <div className={`dept-icon tone-${i % 4}`}>
              <Building2 size={21} />
            </div>
            <h3>{d.department}</h3>
            <div className="dept-stats">
              <div>
                <strong>{d.students}</strong>
                <span>Students</span>
              </div>
              <div>
                <strong>{d.faculty}</strong>
                <span>Faculty</span>
              </div>
            </div>
            <div className="dept-total">
              <span>People in department</span>
              <strong>{d.students + d.faculty}</strong>
            </div>
          </div>
        ))}
      </div>
      {!items.length && !error && (
        <div className="panel">
          <Empty text="Departments will appear after you add student or faculty records." />
        </div>
      )}
    </>
  );
}
export default App;

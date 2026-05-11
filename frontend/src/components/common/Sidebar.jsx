import { NavLink } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

const menuByRole = {
  student: [
    { label: "Dashboard", path: "/student/dashboard" },
    { label: "Jobs", path: "/student/jobs" },
    { label: "Profile", path: "/student/profile" },
    { label: "Applications", path: "/student/applications" }
  ],
  company: [{ label: "Dashboard", path: "/company/dashboard" }],
  super_admin: [{ label: "Dashboard", path: "/admin/dashboard" }],
  admin: [{ label: "Dashboard", path: "/admin/dashboard" }],
  placement_officer: [{ label: "Dashboard", path: "/admin/dashboard" }]
};

export default function Sidebar() {
  const { user } = useAuth();
  const items = menuByRole[user?.role] || [];

  return (
    <aside className="flex min-h-screen w-64 flex-col bg-slate-950 px-4 py-6 text-white">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-slate-400">College ERP</p>
        <h1 className="mt-2 text-xl font-semibold">Placement Portal</h1>
      </div>

      <nav className="mt-8 space-y-2">
        {items.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `block rounded-xl px-4 py-3 text-sm transition ${
                isActive ? "bg-brand-500 text-white" : "text-slate-300 hover:bg-slate-800"
              }`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

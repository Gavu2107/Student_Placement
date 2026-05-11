import { useAuth } from "../../hooks/useAuth";
import Button from "./Button";

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <header className="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-4">
      <div>
        <p className="text-sm text-slate-500">Welcome back</p>
        <h2 className="text-lg font-semibold text-slate-900">{user?.full_name || user?.email}</h2>
      </div>
      <Button className="bg-slate-900 hover:bg-slate-800" onClick={logout}>
        Logout
      </Button>
    </header>
  );
}

import { useEffect, useState } from "react";
import StatCard from "../../components/common/StatCard";
import { adminService } from "../../services/adminService";
import Button from "../../components/common/Button";
import { useAuth } from "../../hooks/useAuth";

export default function AdminDashboardPage() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [companies, setCompanies] = useState([]);
  const [message, setMessage] = useState("");

  const loadDashboard = async () => {
    try {
      const [statsData, companiesData] = await Promise.all([
        adminService.getStats(),
        adminService.getCompanies()
      ]);
      setStats(statsData);
      setCompanies(companiesData);
    } catch (error) {
      setMessage(error.response?.data?.message || "Unable to load admin dashboard.");
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const handleApproval = async (companyId, isApproved) => {
    try {
      await adminService.updateCompanyApproval(companyId, isApproved);
      setMessage(`Company ${isApproved ? "approved" : "moved back to pending"} successfully.`);
      loadDashboard();
    } catch (error) {
      setMessage(error.response?.data?.message || "Unable to update company approval.");
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">
          {user?.role === "super_admin"
            ? "Super Admin Dashboard"
            : user?.role === "placement_officer"
              ? "Placement Officer Dashboard"
              : "Admin Dashboard"}
        </h1>
        <p className="mt-2 text-slate-600">
          {user?.role === "super_admin"
            ? "Platform-wide controls for company approvals, operations, and oversight."
            : "Placement operations overview and quick metrics."}
        </p>
      </div>

      {message ? (
        <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 shadow-sm">
          {message}
        </div>
      ) : null}

      <div className="grid gap-4 md:grid-cols-4">
        <StatCard title="Students" value={stats?.totalStudents ?? "--"} subtitle="Registered students" />
        <StatCard title="Companies" value={stats?.totalCompanies ?? "--"} subtitle="Recruiters onboarded" />
        <StatCard title="Jobs" value={stats?.totalJobs ?? "--"} subtitle="Posted opportunities" />
        <StatCard
          title="Applications"
          value={stats?.totalApplications ?? "--"}
          subtitle="Submitted applications"
        />
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Company Approvals</h2>
            <p className="mt-1 text-sm text-slate-500">
              Pending approvals: {stats?.pendingCompanies ?? 0}
            </p>
          </div>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="text-slate-500">
              <tr>
                <th className="pb-3">Company</th>
                <th className="pb-3">Industry</th>
                <th className="pb-3">Location</th>
                <th className="pb-3">Status</th>
                <th className="pb-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {companies.map((company) => (
                <tr key={company.id} className="border-t border-slate-100">
                  <td className="py-3">
                    <p className="font-medium text-slate-900">{company.company_name}</p>
                    <p className="text-slate-500">{company.email}</p>
                  </td>
                  <td className="py-3">{company.industry || "N/A"}</td>
                  <td className="py-3">{company.location || "N/A"}</td>
                  <td className="py-3">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        company.is_approved
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-amber-100 text-amber-700"
                      }`}
                    >
                      {company.is_approved ? "Approved" : "Pending"}
                    </span>
                  </td>
                  <td className="py-3">
                    {["super_admin", "admin"].includes(user?.role) ? (
                      <Button
                        className={company.is_approved ? "bg-slate-700 hover:bg-slate-800" : ""}
                        onClick={() => handleApproval(company.id, !company.is_approved)}
                      >
                        {company.is_approved ? "Mark Pending" : "Approve"}
                      </Button>
                    ) : (
                      <span className="text-slate-500">View only</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import StatCard from "../../components/common/StatCard";
import { studentService } from "../../services/studentService";
import Button from "../../components/common/Button";

export default function StudentDashboardPage() {
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    studentService.getApplications().then(setApplications).catch(() => setApplications([]));
  }, []);

  const shortlisted = applications.filter((app) =>
    ["shortlisted", "interview_scheduled", "selected"].includes(app.status)
  ).length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Student Dashboard</h1>
        <p className="mt-2 text-slate-600">Track your applications and placement progress.</p>
        <div className="mt-4">
          <Link to="/student/jobs">
            <Button>Browse Jobs</Button>
          </Link>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <StatCard title="Applications" value={applications.length} subtitle="Total jobs applied" />
        <StatCard title="Shortlisted" value={shortlisted} subtitle="Active opportunities" />
        <StatCard
          title="Interviews"
          value={applications.filter((app) => app.status === "interview_scheduled").length}
          subtitle="Upcoming rounds"
        />
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">Recent Applications</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="text-slate-500">
              <tr>
                <th className="pb-3">Company</th>
                <th className="pb-3">Job</th>
                <th className="pb-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {applications.map((application) => (
                <tr key={application.id} className="border-t border-slate-100">
                  <td className="py-3">{application.company_name}</td>
                  <td className="py-3">{application.job_title}</td>
                  <td className="py-3 capitalize">{application.status.replaceAll("_", " ")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

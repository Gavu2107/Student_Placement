import { useEffect, useState } from "react";
import StatCard from "../../components/common/StatCard";
import StatusBadge from "../../components/common/StatusBadge";
import { companyService } from "../../services/companyService";

const statusOptions = [
  "under_review",
  "shortlisted",
  "interview_scheduled",
  "selected",
  "rejected"
];

export default function CompanyDashboardPage() {
  const [dashboard, setDashboard] = useState(null);
  const [message, setMessage] = useState("");

  const loadDashboard = async () => {
    try {
      const data = await companyService.getDashboard();
      setDashboard(data);
    } catch (error) {
      setMessage(error.response?.data?.message || "Unable to load company dashboard.");
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const handleStatusChange = async (applicationId, status) => {
    try {
      await companyService.updateApplicationStatus(applicationId, status);
      setMessage("Application status updated successfully.");
      loadDashboard();
    } catch (error) {
      setMessage(error.response?.data?.message || "Unable to update application status.");
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Company Dashboard</h1>
        <p className="mt-2 text-slate-600">Manage job postings and candidate pipelines.</p>
      </div>

      {message ? (
        <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 shadow-sm">
          {message}
        </div>
      ) : null}

      <div className="grid gap-4 md:grid-cols-4">
        <StatCard title="Company" value={dashboard?.company?.company_name || "--"} subtitle="Recruiter account" />
        <StatCard title="Open Jobs" value={dashboard?.stats?.totalJobs ?? "--"} subtitle="Published by your team" />
        <StatCard
          title="Applications"
          value={dashboard?.stats?.totalApplications ?? "--"}
          subtitle="Student applications received"
        />
        <StatCard
          title="Shortlisted"
          value={dashboard?.stats?.shortlistedCount ?? "--"}
          subtitle="Pipeline progressing candidates"
        />
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">Posted Jobs</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="text-slate-500">
              <tr>
                <th className="pb-3">Role</th>
                <th className="pb-3">Mode</th>
                <th className="pb-3">Deadline</th>
                <th className="pb-3">Applications</th>
              </tr>
            </thead>
            <tbody>
              {(dashboard?.jobs || []).map((job) => (
                <tr key={job.id} className="border-t border-slate-100">
                  <td className="py-3">{job.title}</td>
                  <td className="py-3 capitalize">{job.mode}</td>
                  <td className="py-3">{new Date(job.application_deadline).toLocaleDateString()}</td>
                  <td className="py-3">{job.application_count}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">Applicants</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="text-slate-500">
              <tr>
                <th className="pb-3">Student</th>
                <th className="pb-3">Job</th>
                <th className="pb-3">Department</th>
                <th className="pb-3">CGPA</th>
                <th className="pb-3">Status</th>
                <th className="pb-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {(dashboard?.applications || []).map((application) => (
                <tr key={application.id} className="border-t border-slate-100 align-top">
                  <td className="py-3">
                    <p className="font-medium text-slate-900">{application.student_name}</p>
                    <p className="text-slate-500">{application.student_email}</p>
                  </td>
                  <td className="py-3">{application.job_title}</td>
                  <td className="py-3">{application.department}</td>
                  <td className="py-3">{application.cgpa}</td>
                  <td className="py-3">
                    <StatusBadge value={application.status} />
                  </td>
                  <td className="py-3">
                    <select
                      className="rounded-xl border border-slate-300 px-3 py-2"
                      defaultValue=""
                      onChange={(event) => {
                        if (event.target.value) {
                          handleStatusChange(application.id, event.target.value);
                          event.target.value = "";
                        }
                      }}
                    >
                      <option value="">Update status</option>
                      {statusOptions.map((status) => (
                        <option key={status} value={status}>
                          {status.replaceAll("_", " ")}
                        </option>
                      ))}
                    </select>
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

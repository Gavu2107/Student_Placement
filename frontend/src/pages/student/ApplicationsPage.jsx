import { useEffect, useState } from "react";
import { studentService } from "../../services/studentService";

export default function ApplicationsPage() {
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    studentService.getApplications().then(setApplications).catch(() => setApplications([]));
  }, []);

  return (
    <div>
      <div>
        <h1 className="text-3xl font-bold text-slate-900">My Applications</h1>
        <p className="mt-2 text-slate-600">Follow the status of every application in one place.</p>
      </div>

      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="text-slate-500">
              <tr>
                <th className="pb-3">Company</th>
                <th className="pb-3">Role</th>
                <th className="pb-3">Applied On</th>
                <th className="pb-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {applications.map((item) => (
                <tr key={item.id} className="border-t border-slate-100">
                  <td className="py-3">{item.company_name}</td>
                  <td className="py-3">{item.job_title}</td>
                  <td className="py-3">{new Date(item.applied_at).toLocaleDateString()}</td>
                  <td className="py-3 capitalize">{item.status.replaceAll("_", " ")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

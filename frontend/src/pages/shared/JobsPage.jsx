import { useEffect, useState } from "react";
import { jobService } from "../../services/jobService";
import { studentService } from "../../services/studentService";
import { formatCurrency } from "../../utils/helpers";
import { useAuth } from "../../hooks/useAuth";
import Button from "../../components/common/Button";

export default function JobsPage() {
  const { user } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [appliedJobIds, setAppliedJobIds] = useState([]);
  const [submittingJobId, setSubmittingJobId] = useState(null);
  const [message, setMessage] = useState("");
  const [loadError, setLoadError] = useState("");
  const isStudent = user?.role === "student";

  useEffect(() => {
    jobService
      .listJobs()
      .then((data) => {
        setJobs(data);
        setLoadError("");
      })
      .catch((error) => {
        setJobs([]);
        setLoadError(
          error.response?.data?.message ||
            "Unable to load jobs. Please check whether the backend is running and the database has jobs."
        );
      });
  }, []);

  useEffect(() => {
    if (!isStudent) {
      return;
    }

    studentService
      .getApplications()
      .then((items) => setAppliedJobIds(items.map((item) => item.job_id)))
      .catch(() => setAppliedJobIds([]));
  }, [isStudent]);

  const handleApply = async (jobId) => {
    setMessage("");
    setSubmittingJobId(jobId);

    try {
      await studentService.applyToJob(jobId);
      setAppliedJobIds((current) => [...new Set([...current, jobId])]);
      setMessage("Application submitted successfully.");
    } catch (error) {
      setMessage(error.response?.data?.message || "Unable to apply right now.");
    } finally {
      setSubmittingJobId(null);
    }
  };

  return (
    <section className="mx-auto max-w-7xl px-6 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Open Opportunities</h1>
        <p className="mt-2 text-slate-600">Latest campus jobs and placement openings.</p>
      </div>

      {message ? (
        <div className="mb-6 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 shadow-sm">
          {message}
        </div>
      ) : null}

      {loadError ? (
        <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {loadError}
        </div>
      ) : null}

      {!loadError && jobs.length === 0 ? (
        <div className="mb-6 rounded-2xl border border-slate-200 bg-white px-4 py-6 text-sm text-slate-600 shadow-sm">
          No jobs found yet. Seed the database or create jobs from the company side.
        </div>
      ) : null}

      <div className="grid gap-4">
        {jobs.map((job) => (
          <article key={job.id} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h2 className="text-xl font-semibold text-slate-900">{job.title}</h2>
                <p className="mt-1 text-sm text-slate-500">{job.company_name}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="rounded-full bg-brand-50 px-3 py-1 text-sm font-medium text-brand-700">
                  {job.job_type}
                </span>
                {isStudent ? (
                  appliedJobIds.includes(job.id) ? (
                    <span className="rounded-full bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-700">
                      Applied
                    </span>
                  ) : (
                    <Button
                      className="px-3 py-2 text-sm"
                      onClick={() => handleApply(job.id)}
                      disabled={submittingJobId === job.id}
                    >
                      {submittingJobId === job.id ? "Applying..." : "Apply Now"}
                    </Button>
                  )
                ) : null}
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-4 text-sm text-slate-600">
              <span>{job.location || "Location TBD"}</span>
              <span>{job.mode}</span>
              <span>{formatCurrency(job.salary_package)}</span>
            </div>
            <p className="mt-4 line-clamp-2 text-slate-600">{job.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

import { useEffect, useState } from "react";
import { studentService } from "../../services/studentService";

export default function StudentProfilePage() {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    studentService.getProfile().then(setProfile).catch(() => setProfile(null));
  }, []);

  if (!profile) {
    return <div className="text-slate-500">Loading profile...</div>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">My Profile</h1>
        <p className="mt-2 text-slate-600">Academic and placement profile snapshot.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">Basic Details</h2>
          <dl className="mt-4 space-y-3 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-slate-500">Name</dt>
              <dd>{profile.full_name}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-slate-500">Email</dt>
              <dd>{profile.email}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-slate-500">Enrollment</dt>
              <dd>{profile.enrollment_no}</dd>
            </div>
          </dl>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">Academic Details</h2>
          <dl className="mt-4 space-y-3 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-slate-500">Department</dt>
              <dd>{profile.department}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-slate-500">Course</dt>
              <dd>{profile.course}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-slate-500">CGPA</dt>
              <dd>{profile.cgpa}</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}

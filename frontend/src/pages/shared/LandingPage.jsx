import { Link } from "react-router-dom";
import Button from "../../components/common/Button";

export default function LandingPage() {
  return (
    <section className="mx-auto grid min-h-[calc(100vh-73px)] max-w-7xl items-center gap-12 px-6 py-16 md:grid-cols-2">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-500">
          Campus Hiring Platform
        </p>
        <h1 className="mt-4 text-5xl font-bold leading-tight text-slate-900">
          Manage placements with the clarity of a modern SaaS product.
        </h1>
        <p className="mt-6 max-w-xl text-lg text-slate-600">
          A unified portal for students, recruiters, and placement officers to manage jobs,
          applications, resumes, and outcomes.
        </p>
        <div className="mt-8 flex gap-4">
          <Link to="/signup">
            <Button>Get Started</Button>
          </Link>
          <Link to="/jobs">
            <Button className="bg-white text-slate-900 ring-1 ring-slate-300 hover:bg-slate-100">
              Browse Jobs
            </Button>
          </Link>
        </div>
      </div>
      <div className="rounded-[32px] bg-gradient-to-br from-brand-600 via-brand-500 to-tealish p-8 text-white shadow-2xl">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl bg-white/15 p-5">
            <p className="text-sm">Students</p>
            <p className="mt-3 text-3xl font-semibold">1,250+</p>
          </div>
          <div className="rounded-2xl bg-white/15 p-5">
            <p className="text-sm">Companies</p>
            <p className="mt-3 text-3xl font-semibold">90+</p>
          </div>
          <div className="rounded-2xl bg-white/15 p-5">
            <p className="text-sm">Open Roles</p>
            <p className="mt-3 text-3xl font-semibold">145</p>
          </div>
          <div className="rounded-2xl bg-white/15 p-5">
            <p className="text-sm">Offers Released</p>
            <p className="mt-3 text-3xl font-semibold">320</p>
          </div>
        </div>
      </div>
    </section>
  );
}

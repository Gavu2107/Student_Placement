import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { authService } from "../../services/authService";
import { useAuth } from "../../hooks/useAuth";
import Button from "../../components/common/Button";

const initialStudentForm = {
  fullName: "",
  email: "",
  password: "",
  enrollmentNo: "",
  department: "",
  course: "",
  graduationYear: "",
  cgpa: ""
};

const initialCompanyForm = {
  fullName: "",
  email: "",
  password: "",
  companyName: "",
  phone: "",
  hrEmail: ""
};

export default function SignupPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [role, setRole] = useState("student");
  const [form, setForm] = useState(initialStudentForm);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});

  const validateForm = () => {
    const nextErrors = {};

    if (!form.fullName.trim()) nextErrors.fullName = "Full name is required";
    if (!form.email.trim()) nextErrors.email = "Email is required";
    if (!form.password || form.password.length < 6) {
      nextErrors.password = "Password must be at least 6 characters";
    }

    if (role === "student") {
      if (!form.enrollmentNo.trim()) nextErrors.enrollmentNo = "Enrollment number is required";
      if (!form.department.trim()) nextErrors.department = "Department is required";
      if (!form.course.trim()) nextErrors.course = "Course is required";

      const graduationYear = Number(form.graduationYear);
      if (
        !form.graduationYear ||
        Number.isNaN(graduationYear) ||
        graduationYear < 2020 ||
        graduationYear > 2100
      ) {
        nextErrors.graduationYear = "Graduation year must be between 2020 and 2100";
      }

      const cgpa = Number(form.cgpa);
      if (form.cgpa === "" || Number.isNaN(cgpa) || cgpa < 0 || cgpa > 10) {
        nextErrors.cgpa = "CGPA must be between 0 and 10";
      }
    } else {
      if (!form.companyName.trim()) nextErrors.companyName = "Company name is required";
    }

    setFieldErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleRoleChange = (nextRole) => {
    setRole(nextRole);
    setError("");
    setSuccessMessage("");
    setFieldErrors({});
    setForm(nextRole === "student" ? initialStudentForm : initialCompanyForm);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSuccessMessage("");
    setFieldErrors({});

    if (!validateForm()) {
      return;
    }

    try {
      if (role === "student") {
        const data = await authService.registerStudent({
          ...form,
          graduationYear: Number(form.graduationYear),
          cgpa: Number(form.cgpa)
        });
        login(data);
        navigate("/student/dashboard");
      } else {
        await authService.registerCompany({
          ...form,
          hrEmail: form.hrEmail || form.email
        });
        setSuccessMessage(
          "Company account created successfully. You can log in now, but job posting will be available after admin approval."
        );
        setForm(initialCompanyForm);
      }
    } catch (err) {
      const apiErrors = err.response?.data?.errors;

      if (Array.isArray(apiErrors) && apiErrors.length) {
        const nextErrors = {};
        apiErrors.forEach((item) => {
          if (item.path) {
            nextErrors[item.path] = item.msg;
          }
        });
        setFieldErrors(nextErrors);
        setError(apiErrors[0].msg || "Please correct the highlighted fields");
      } else {
        setError(err.response?.data?.message || "Signup failed");
      }
    }
  };

  return (
    <section className="mx-auto max-w-3xl px-6 py-12">
      <form onSubmit={handleSubmit} className="rounded-3xl bg-white p-8 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">
              Create {role === "student" ? "student" : "company"} account
            </h1>
            <p className="mt-2 text-slate-600">
              {role === "student"
                ? "Register and start applying to campus opportunities."
                : "Register your company to post jobs and review student applications."}
            </p>
          </div>
          <div className="rounded-2xl bg-slate-100 p-1">
            <button
              type="button"
              className={`rounded-xl px-4 py-2 text-sm font-medium ${
                role === "student" ? "bg-white text-slate-900 shadow-sm" : "text-slate-600"
              }`}
              onClick={() => handleRoleChange("student")}
            >
              Student
            </button>
            <button
              type="button"
              className={`rounded-xl px-4 py-2 text-sm font-medium ${
                role === "company" ? "bg-white text-slate-900 shadow-sm" : "text-slate-600"
              }`}
              onClick={() => handleRoleChange("company")}
            >
              Company
            </button>
          </div>
        </div>

        {error ? <p className="mt-4 text-sm text-red-600">{error}</p> : null}
        {successMessage ? <p className="mt-4 text-sm text-emerald-600">{successMessage}</p> : null}

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {(
            role === "student"
              ? [
                  ["fullName", "Full Name"],
                  ["email", "Email"],
                  ["password", "Password"],
                  ["enrollmentNo", "Enrollment Number"],
                  ["department", "Department"],
                  ["course", "Course"],
                  ["graduationYear", "Graduation Year"],
                  ["cgpa", "CGPA"]
                ]
              : [
                  ["fullName", "Contact Person Name"],
                  ["email", "Login Email"],
                  ["password", "Password"],
                  ["companyName", "Company Name"],
                  ["phone", "Phone Number"],
                  ["hrEmail", "HR Email"]
                ]
          ).map(([key, label]) => (
            <div key={key}>
              <input
                className={`w-full rounded-xl border px-4 py-3 outline-none focus:border-brand-500 ${
                  fieldErrors[key] ? "border-red-400" : "border-slate-300"
                }`}
                placeholder={label}
                type={
                  key === "password"
                    ? "password"
                    : key === "email"
                      ? "email"
                      : key === "hrEmail"
                        ? "email"
                      : key === "graduationYear" || key === "cgpa"
                        ? "number"
                        : "text"
                }
                step={key === "cgpa" ? "0.01" : undefined}
                value={form[key]}
                onChange={(e) => setForm({ ...form, [key]: e.target.value })}
              />
              {fieldErrors[key] ? <p className="mt-1 text-sm text-red-600">{fieldErrors[key]}</p> : null}
            </div>
          ))}
        </div>

        <Button className="mt-6" type="submit">
          Create {role === "student" ? "Student" : "Company"} Account
        </Button>
      </form>
    </section>
  );
}

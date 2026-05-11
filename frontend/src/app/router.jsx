import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import PublicLayout from "../layouts/PublicLayout";
import DashboardLayout from "../layouts/DashboardLayout";
import LoginPage from "../pages/auth/LoginPage";
import SignupPage from "../pages/auth/SignupPage";
import LandingPage from "../pages/shared/LandingPage";
import JobsPage from "../pages/shared/JobsPage";
import StudentDashboardPage from "../pages/student/StudentDashboardPage";
import StudentProfilePage from "../pages/student/StudentProfilePage";
import ApplicationsPage from "../pages/student/ApplicationsPage";
import CompanyDashboardPage from "../pages/company/CompanyDashboardPage";
import AdminDashboardPage from "../pages/admin/AdminDashboardPage";
import ProtectedRoute from "../routes/ProtectedRoute";
import RoleRoute from "../routes/RoleRoute";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        element: <PublicLayout />,
        children: [
          { index: true, element: <LandingPage /> },
          { path: "login", element: <LoginPage /> },
          { path: "signup", element: <SignupPage /> },
          { path: "jobs", element: <JobsPage /> }
        ]
      },
      {
        path: "student",
        element: (
          <ProtectedRoute>
            <RoleRoute allowedRoles={["student"]}>
              <DashboardLayout />
            </RoleRoute>
          </ProtectedRoute>
        ),
        children: [
          { path: "dashboard", element: <StudentDashboardPage /> },
          { path: "jobs", element: <JobsPage /> },
          { path: "profile", element: <StudentProfilePage /> },
          { path: "applications", element: <ApplicationsPage /> }
        ]
      },
      {
        path: "company",
        element: (
          <ProtectedRoute>
            <RoleRoute allowedRoles={["company"]}>
              <DashboardLayout />
            </RoleRoute>
          </ProtectedRoute>
        ),
        children: [{ path: "dashboard", element: <CompanyDashboardPage /> }]
      },
      {
        path: "admin",
        element: (
          <ProtectedRoute>
            <RoleRoute allowedRoles={["super_admin", "admin", "placement_officer"]}>
              <DashboardLayout />
            </RoleRoute>
          </ProtectedRoute>
        ),
        children: [{ path: "dashboard", element: <AdminDashboardPage /> }]
      }
    ]
  }
]);

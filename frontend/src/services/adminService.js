import { apiClient } from "./apiClient";

export const adminService = {
  async getStats() {
    const response = await apiClient.get("/admin/dashboard/stats");
    return response.data.data;
  },
  async getStudents() {
    const response = await apiClient.get("/admin/students");
    return response.data.data;
  },
  async getCompanies() {
    const response = await apiClient.get("/admin/companies");
    return response.data.data;
  },
  async updateCompanyApproval(companyId, isApproved) {
    const response = await apiClient.patch(`/admin/companies/${companyId}/approval`, {
      isApproved
    });
    return response.data.data;
  },
  async updateCompanyStatus(companyId, isActive) {
    const response = await apiClient.patch(`/admin/companies/${companyId}/status`, {
      isActive
    });
    return response.data.data;
  },
  async updateStudentStatus(studentId, isActive) {
    const response = await apiClient.patch(`/admin/students/${studentId}/status`, {
      isActive
    });
    return response.data.data;
  }
};

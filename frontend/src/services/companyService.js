import { apiClient } from "./apiClient";

export const companyService = {
  async getDashboard() {
    const response = await apiClient.get("/companies/dashboard");
    return response.data.data;
  },
  async updateApplicationStatus(applicationId, status) {
    const response = await apiClient.patch(`/companies/applications/${applicationId}/status`, {
      status
    });
    return response.data.data;
  }
};

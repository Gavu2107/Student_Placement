import { apiClient } from "./apiClient";

export const studentService = {
  async getProfile() {
    const response = await apiClient.get("/students/profile");
    return response.data.data;
  },
  async getApplications() {
    const response = await apiClient.get("/students/applications");
    return response.data.data;
  },
  async applyToJob(jobId, payload = {}) {
    const response = await apiClient.post(`/students/jobs/${jobId}/apply`, payload);
    return response.data.data;
  }
};

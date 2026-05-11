import { apiClient } from "./apiClient";

export const jobService = {
  async listJobs() {
    const response = await apiClient.get("/jobs");
    return response.data.data;
  }
};

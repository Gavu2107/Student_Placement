import { apiClient } from "./apiClient";

export const authService = {
  async login(payload) {
    const response = await apiClient.post("/auth/login", payload);
    return response.data.data;
  },
  async registerStudent(payload) {
    const response = await apiClient.post("/auth/register/student", payload);
    return response.data.data;
  },
  async registerCompany(payload) {
    const response = await apiClient.post("/auth/register/company", payload);
    return response.data.data;
  },
  async getCurrentUser() {
    const response = await apiClient.get("/auth/me");
    return response.data.data;
  }
};

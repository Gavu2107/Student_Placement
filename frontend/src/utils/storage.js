export const storage = {
  getToken() {
    return localStorage.getItem("placement_portal_token");
  },
  setToken(token) {
    localStorage.setItem("placement_portal_token", token);
  },
  clear() {
    localStorage.removeItem("placement_portal_token");
  }
};

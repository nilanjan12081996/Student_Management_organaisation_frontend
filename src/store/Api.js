import axios from "axios";

const api = axios.create({
  baseURL:
    import.meta.env.VITE_API_BASE_URL || "http://localhost:8080/skyware/api",
});

api.interceptors.request.use((req) => {
  let token = null;
  const stored =
    sessionStorage.getItem("organisation_auth") ||
    localStorage.getItem("organisation_auth");

  if (stored) {
    try {
      const parsed = JSON.parse(stored);
      token =
        parsed?.token ||
        parsed?.accessToken ||
        parsed?.access_token ||
        parsed?.jwt ||
        parsed?.jwtToken ||
        (typeof parsed === "string" ? parsed : null);
    } catch {
      token = stored;
    }
  }

  req.headers["Content-Type"] = "application/json";
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
    req.headers["token"] = token;
  }
  req.headers["Domain"] = window.location.origin;

  return req;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && [401, 403].includes(error.response.status)) {
      sessionStorage.removeItem("organisation_auth");
    }
    return Promise.reject(error);
  }
);

export default api;

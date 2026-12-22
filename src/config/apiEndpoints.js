/**
 * Central API endpoint paths for the Company (Organisation) Panel.
 * Base URL comes from VITE_API_BASE_URL (http://localhost:8080/skyware/api).
 */
export const API_ENDPOINTS = {
  COMPANY_REGISTER: "/company/register",
  COMPANY_VERIFY_OTP: "/company/verify-otp",
  ORGANISATION_LOGIN: "/organaisation/login",
  ORGANISATION_SIDEBAR_LIST: "/organaisation/sidebar/list",
  COMPANY_TEACHERS_LIST: "/teacher/company/teachers",
  COMPANY_TEACHERS_COUNT: "/teacher/company/count",
  COMPANY_TEACHERS_ACTIVE_COUNT: "/teacher/company/teachers/active",
  COMPANY_TEACHERS_INACTIVE_COUNT: "/teacher/company/teachers/inactive",
  FORGOT_PASSWORD: "/organaisation/forgot-password",
  RESET_PASSWORD: "/organaisation/reset-password",
};

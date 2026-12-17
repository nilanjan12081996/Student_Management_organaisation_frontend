import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../store/Api";
import errorHandler from "../store/ErrorHandler";
import { API_ENDPOINTS } from "../config/apiEndpoints";

const isSuccessResponse = (res) => {
  const data = res?.data;
  if (!res || res.status < 200 || res.status >= 300) return false;
  if (data?.status === false || data?.success === false) return false;
  const code = data?.statusCode ?? data?.status_code;
  if (code !== undefined && code >= 400) return false;
  return true;
};

/**
 * Register a new company (organisation).
 * Endpoint: POST http://localhost:8080/skyware/api/company/register
 */
export const registerCompany = createAsyncThunk(
  "company/registerCompany",
  async (companyInput, { rejectWithValue }) => {
    try {
      const response = await api.post(
        API_ENDPOINTS.COMPANY_REGISTER,
        companyInput
      );
      if (isSuccessResponse(response)) {
        return response.data;
      }
      return rejectWithValue(errorHandler(response));
    } catch (err) {
      return rejectWithValue(errorHandler(err));
    }
  }
);

/**
 * Verify company registration OTP.
 * Endpoint: POST http://localhost:8080/skyware/api/company/verify-otp
 */
export const verifyCompanyOtp = createAsyncThunk(
  "company/verifyCompanyOtp",
  async (otpInput, { rejectWithValue }) => {
    try {
      const response = await api.post(
        API_ENDPOINTS.COMPANY_VERIFY_OTP,
        otpInput
      );
      if (isSuccessResponse(response)) {
        return response.data;
      }
      return rejectWithValue(errorHandler(response));
    } catch (err) {
      return rejectWithValue(errorHandler(err));
    }
  }
);

/**
 * Log in to the organisation panel.
 * Endpoint: POST http://localhost:8080/skyware/api/organaisation/login
 */
export const loginOrganisation = createAsyncThunk(
  "company/loginOrganisation",
  async (credentials, { rejectWithValue }) => {
    try {
      const response = await api.post(
        API_ENDPOINTS.ORGANISATION_LOGIN,
        credentials
      );
      if (isSuccessResponse(response)) {
        return response.data;
      }
      return rejectWithValue(errorHandler(response));
    } catch (err) {
      return rejectWithValue(errorHandler(err));
    }
  }
);

const getStoredCompany = () => {
  try {
    const raw = sessionStorage.getItem("organisation_auth");
    return raw ? JSON.parse(raw)?.company || null : null;
  } catch {
    return null;
  }
};

const initialState = {
  company: getStoredCompany(),
  pendingVerifyEmail: sessionStorage.getItem("pending_verify_email") || "",
  isAuthenticated: Boolean(sessionStorage.getItem("organisation_auth")),
  loadingRegister: false,
  loadingVerifyOtp: false,
  loadingLogin: false,
  error: null,
  message: null,
};

const CompanySlice = createSlice({
  name: "company",
  initialState,
  reducers: {
    logoutCompany: (state) => {
      state.company = null;
      state.isAuthenticated = false;
      state.error = null;
      state.message = null;
      sessionStorage.removeItem("organisation_auth");
      localStorage.removeItem("organisation_name");
      localStorage.removeItem("organisation_email");
    },
    clearCompanyError: (state) => {
      state.error = null;
      state.message = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(registerCompany.pending, (state) => {
        state.loadingRegister = true;
        state.error = null;
        state.message = null;
      })
      .addCase(registerCompany.fulfilled, (state, action) => {
        state.loadingRegister = false;
        const email = action.meta?.arg?.email || "";
        state.pendingVerifyEmail = email;
        if (email) {
          sessionStorage.setItem("pending_verify_email", email);
        }
        state.message =
          action.payload?.message ||
          "Registered successfully! Please verify your OTP.";
      })
      .addCase(registerCompany.rejected, (state, { payload }) => {
        state.loadingRegister = false;
        state.error = payload;
      })
      .addCase(verifyCompanyOtp.pending, (state) => {
        state.loadingVerifyOtp = true;
        state.error = null;
        state.message = null;
      })
      .addCase(verifyCompanyOtp.fulfilled, (state, { payload }) => {
        state.loadingVerifyOtp = false;
        state.pendingVerifyEmail = "";
        sessionStorage.removeItem("pending_verify_email");
        state.message =
          payload?.message || "OTP verified successfully! Please log in.";
      })
      .addCase(verifyCompanyOtp.rejected, (state, { payload }) => {
        state.loadingVerifyOtp = false;
        state.error = payload;
      })
      .addCase(loginOrganisation.pending, (state) => {
        state.loadingLogin = true;
        state.error = null;
        state.message = null;
      })
      .addCase(loginOrganisation.fulfilled, (state, { payload }) => {
        state.loadingLogin = false;
        state.isAuthenticated = true;

        const token =
          payload?.token ||
          payload?.accessToken ||
          payload?.access_token ||
          payload?.jwt ||
          payload?.jwtToken ||
          payload?.data?.token ||
          payload?.data?.accessToken ||
          payload?.data?.jwt ||
          "";

        const companyData =
          payload?.data?.company ||
          payload?.data?.organisation ||
          payload?.data?.organization ||
          payload?.data?.user ||
          payload?.company ||
          payload?.organisation ||
          payload?.organization ||
          payload?.user ||
          (payload?.data && typeof payload.data === "object"
            ? payload.data
            : {});

        state.company = companyData;
        state.message = payload?.message || "Login successful!";

        sessionStorage.setItem(
          "organisation_auth",
          JSON.stringify({ token, company: companyData })
        );

        const displayName =
          companyData?.name ||
          companyData?.companyName ||
          companyData?.company_name;
        const displayEmail =
          companyData?.email ||
          companyData?.companyEmail ||
          companyData?.company_email;

        if (displayName) {
          localStorage.setItem("organisation_name", displayName);
        }
        if (displayEmail) {
          localStorage.setItem("organisation_email", displayEmail);
        }
      })
      .addCase(loginOrganisation.rejected, (state, { payload }) => {
        state.loadingLogin = false;
        state.error = payload;
      });
  },
});

export const { logoutCompany, clearCompanyError } = CompanySlice.actions;
export default CompanySlice.reducer;

import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../store/Api";
import errorHandler from "../store/ErrorHandler";
import { API_ENDPOINTS } from "../config/apiEndpoints";

const hasApiBaseUrl = () => Boolean(import.meta.env.VITE_API_BASE_URL?.trim());

const isSuccessResponse = (res) => {
  const status = res?.data?.statusCode ?? res?.data?.status_code;
  return status === 200 || status === 201 || res?.data?.status === true;
};

/**
 * Register a new organisation.
 * Falls back to local UI preview mode when VITE_API_BASE_URL is not configured yet.
 */
export const registerOrganisation = createAsyncThunk(
  "auth/registerOrganisation",
  async (userInput, { rejectWithValue }) => {
    try {
      if (!hasApiBaseUrl()) {
        const existing = JSON.parse(
          localStorage.getItem("preview_organisations") || "[]"
        );
        const alreadyExists = existing.some(
          (org) => org.email?.toLowerCase() === userInput.email?.toLowerCase()
        );
        if (alreadyExists) {
          return rejectWithValue("An organisation with this email is already registered.");
        }
        const newOrg = {
          id: Date.now(),
          name: userInput.name,
          email: userInput.email,
          phone: userInput.phone,
          domain: userInput.domain || "",
          password: userInput.password,
        };
        localStorage.setItem(
          "preview_organisations",
          JSON.stringify([...existing, newOrg])
        );
        return {
          status: true,
          message: "Organisation registered successfully! Please log in.",
          data: {
            id: newOrg.id,
            name: newOrg.name,
            email: newOrg.email,
            phone: newOrg.phone,
            domain: newOrg.domain,
          },
        };
      }

      const response = await api.post(
        API_ENDPOINTS.ORGANISATION_REGISTER,
        userInput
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
 * Log in to the Organisation Panel.
 * Falls back to local UI preview mode when VITE_API_BASE_URL is not configured yet.
 */
export const loginOrganisation = createAsyncThunk(
  "auth/loginOrganisation",
  async (userInput, { rejectWithValue }) => {
    try {
      if (!hasApiBaseUrl()) {
        const existing = JSON.parse(
          localStorage.getItem("preview_organisations") || "[]"
        );
        const matched = existing.find(
          (org) =>
            org.email?.toLowerCase() === userInput.email?.toLowerCase() &&
            org.password === userInput.password
        );

        // Allow login with a registered preview org, or any non-empty credentials when testing UI directly
        if (existing.length > 0 && !matched) {
          return rejectWithValue("Invalid email or password.");
        }

        const orgProfile = matched
          ? {
              id: matched.id,
              name: matched.name,
              email: matched.email,
              phone: matched.phone,
              domain: matched.domain,
            }
          : {
              id: 1,
              name: userInput.email?.split("@")[0] || "Organisation",
              email: userInput.email,
            };

        return {
          status: true,
          message: "Login successful!",
          token: "preview-organisation-token",
          data: orgProfile,
        };
      }

      const response = await api.post(
        API_ENDPOINTS.ORGANISATION_LOGIN,
        userInput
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

export const forgotPassword = createAsyncThunk(
  "auth/forgotPassword",
  async (userInput, { rejectWithValue }) => {
    try {
      if (!hasApiBaseUrl()) {
        return {
          status: true,
          message: "Password reset link sent (UI preview mode).",
        };
      }
      const response = await api.post(API_ENDPOINTS.FORGOT_PASSWORD, userInput);
      if (isSuccessResponse(response)) {
        return response.data;
      }
      return rejectWithValue(errorHandler(response));
    } catch (err) {
      return rejectWithValue(errorHandler(err));
    }
  }
);

export const resetPassword = createAsyncThunk(
  "auth/resetPassword",
  async (userInput, { rejectWithValue }) => {
    try {
      if (!hasApiBaseUrl()) {
        return {
          status: true,
          message: "Password updated successfully (UI preview mode).",
        };
      }
      const response = await api.post(API_ENDPOINTS.RESET_PASSWORD, userInput);
      if (isSuccessResponse(response)) {
        return response.data;
      }
      return rejectWithValue(errorHandler(response));
    } catch (err) {
      return rejectWithValue(errorHandler(err));
    }
  }
);

const getStoredUser = () => {
  try {
    const raw = sessionStorage.getItem("organisation_auth");
    return raw ? JSON.parse(raw)?.user || null : null;
  } catch {
    return null;
  }
};

const initialState = {
  user: getStoredUser(),
  isAuthenticated: Boolean(sessionStorage.getItem("organisation_auth")),
  loadingRegister: false,
  loadingLogin: false,
  loadingForgot: false,
  error: null,
  message: null,
};

const AuthSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      state.error = null;
      state.message = null;
      sessionStorage.removeItem("organisation_auth");
      localStorage.removeItem("organisation_name");
      localStorage.removeItem("organisation_email");
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(registerOrganisation.pending, (state) => {
        state.loadingRegister = true;
        state.error = null;
      })
      .addCase(registerOrganisation.fulfilled, (state, { payload }) => {
        state.loadingRegister = false;
        state.message = payload?.message || "Registered successfully";
      })
      .addCase(registerOrganisation.rejected, (state, { payload }) => {
        state.loadingRegister = false;
        state.error = payload;
      })
      .addCase(loginOrganisation.pending, (state) => {
        state.loadingLogin = true;
        state.error = null;
      })
      .addCase(loginOrganisation.fulfilled, (state, { payload }) => {
        state.loadingLogin = false;
        state.isAuthenticated = true;
        const token =
          payload?.token ||
          payload?.access_token ||
          payload?.data?.token ||
          "";
        const orgData = payload?.data?.user || payload?.data || payload?.user || {};
        state.user = orgData;
        sessionStorage.setItem(
          "organisation_auth",
          JSON.stringify({ token, user: orgData })
        );
        if (orgData?.name) {
          localStorage.setItem("organisation_name", orgData.name);
        }
        if (orgData?.email) {
          localStorage.setItem("organisation_email", orgData.email);
        }
      })
      .addCase(loginOrganisation.rejected, (state, { payload }) => {
        state.loadingLogin = false;
        state.error = payload;
      })
      .addCase(forgotPassword.pending, (state) => {
        state.loadingForgot = true;
        state.error = null;
      })
      .addCase(forgotPassword.fulfilled, (state, { payload }) => {
        state.loadingForgot = false;
        state.message = payload?.message;
      })
      .addCase(forgotPassword.rejected, (state, { payload }) => {
        state.loadingForgot = false;
        state.error = payload;
      });
  },
});

export const { logout } = AuthSlice.actions;
export default AuthSlice.reducer;

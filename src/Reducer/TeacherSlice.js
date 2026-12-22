import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../store/Api";
import errorHandler from "../store/ErrorHandler";
import { API_ENDPOINTS } from "../config/apiEndpoints";

const extractTeachersArray = (payload) => {
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.data)) return payload.data;
  if (Array.isArray(payload?.teachers)) return payload.teachers;
  if (Array.isArray(payload?.result)) return payload.result;
  if (Array.isArray(payload?.data?.teachers)) return payload.data.teachers;
  if (Array.isArray(payload?.data?.list)) return payload.data.list;
  if (Array.isArray(payload?.data?.content)) return payload.data.content;
  return [];
};

const extractCount = (payload) => {
  if (typeof payload === "number" && !Number.isNaN(payload)) return payload;
  if (typeof payload === "string" && payload.trim() !== "" && !Number.isNaN(Number(payload))) {
    return Number(payload);
  }
  if (Array.isArray(payload)) return payload.length;
  if (payload && typeof payload === "object") {
    const directCandidates = [
      payload.count,
      payload.total,
      payload.totalTeachers,
      payload.total_teachers,
      payload.activeTeachers,
      payload.active_teachers,
      payload.inactiveTeachers,
      payload.inactive_teachers,
      payload.activeCount,
      payload.inactiveCount,
      payload.active,
      payload.inactive,
    ];
    for (const val of directCandidates) {
      if (typeof val === "number" && !Number.isNaN(val)) return val;
      if (typeof val === "string" && val.trim() !== "" && !Number.isNaN(Number(val))) {
        return Number(val);
      }
    }
    if (payload.data !== undefined) {
      return extractCount(payload.data);
    }
    if (payload.result !== undefined) {
      return extractCount(payload.result);
    }
  }
  return 0;
};

/**
 * Fetch all teachers belonging to the logged-in company (organisation).
 * Endpoint: GET http://localhost:8080/skyware/api/teacher/company/teachers
 */
export const getCompanyTeachers = createAsyncThunk(
  "teachers/getCompanyTeachers",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get(API_ENDPOINTS.COMPANY_TEACHERS_LIST);
      if (response.status >= 200 && response.status < 300) {
        return {
          list: extractTeachersArray(response.data),
          message: response.data?.message || "",
        };
      }
      return rejectWithValue(errorHandler(response));
    } catch (err) {
      return rejectWithValue(errorHandler(err));
    }
  }
);

/**
 * Fetch total teachers count for the company.
 * Endpoint: GET http://localhost:8080/skyware/api/teacher/company/count
 */
export const getCompanyTeachersCount = createAsyncThunk(
  "teachers/getCompanyTeachersCount",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get(API_ENDPOINTS.COMPANY_TEACHERS_COUNT);
      if (response.status >= 200 && response.status < 300) {
        return extractCount(response.data);
      }
      return rejectWithValue(errorHandler(response));
    } catch (err) {
      return rejectWithValue(errorHandler(err));
    }
  }
);

/**
 * Fetch active teachers count for the company.
 * Endpoint: GET http://localhost:8080/skyware/api/teacher/company/teachers/active
 */
export const getCompanyActiveTeachersCount = createAsyncThunk(
  "teachers/getCompanyActiveTeachersCount",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get(
        API_ENDPOINTS.COMPANY_TEACHERS_ACTIVE_COUNT
      );
      if (response.status >= 200 && response.status < 300) {
        return extractCount(response.data);
      }
      return rejectWithValue(errorHandler(response));
    } catch (err) {
      return rejectWithValue(errorHandler(err));
    }
  }
);

/**
 * Fetch inactive teachers count for the company.
 * Endpoint: GET http://localhost:8080/skyware/api/teacher/company/teachers/inactive
 */
export const getCompanyInactiveTeachersCount = createAsyncThunk(
  "teachers/getCompanyInactiveTeachersCount",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get(
        API_ENDPOINTS.COMPANY_TEACHERS_INACTIVE_COUNT
      );
      if (response.status >= 200 && response.status < 300) {
        return extractCount(response.data);
      }
      return rejectWithValue(errorHandler(response));
    } catch (err) {
      return rejectWithValue(errorHandler(err));
    }
  }
);

const initialState = {
  teachersList: [],
  totalCount: 0,
  activeCount: 0,
  inactiveCount: 0,
  loading: false,
  pendingCountRequests: 0,
  countsLoading: false,
  error: null,
  countsError: null,
  message: "",
};

const TeacherSlice = createSlice({
  name: "teachers",
  initialState,
  reducers: {
    clearTeachers: (state) => {
      state.teachersList = [];
      state.totalCount = 0;
      state.activeCount = 0;
      state.inactiveCount = 0;
      state.pendingCountRequests = 0;
      state.countsLoading = false;
      state.error = null;
      state.countsError = null;
      state.message = "";
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getCompanyTeachers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getCompanyTeachers.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.teachersList = payload?.list || [];
        state.message = payload?.message || "";
      })
      .addCase(getCompanyTeachers.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload;
      })
      .addCase(getCompanyTeachersCount.pending, (state) => {
        state.pendingCountRequests += 1;
        state.countsLoading = true;
        state.countsError = null;
      })
      .addCase(getCompanyTeachersCount.fulfilled, (state, { payload }) => {
        state.pendingCountRequests = Math.max(0, state.pendingCountRequests - 1);
        state.countsLoading = state.pendingCountRequests > 0;
        state.totalCount = payload ?? 0;
      })
      .addCase(getCompanyTeachersCount.rejected, (state, { payload }) => {
        state.pendingCountRequests = Math.max(0, state.pendingCountRequests - 1);
        state.countsLoading = state.pendingCountRequests > 0;
        state.countsError = payload;
      })
      .addCase(getCompanyActiveTeachersCount.pending, (state) => {
        state.pendingCountRequests += 1;
        state.countsLoading = true;
        state.countsError = null;
      })
      .addCase(getCompanyActiveTeachersCount.fulfilled, (state, { payload }) => {
        state.pendingCountRequests = Math.max(0, state.pendingCountRequests - 1);
        state.countsLoading = state.pendingCountRequests > 0;
        state.activeCount = payload ?? 0;
      })
      .addCase(getCompanyActiveTeachersCount.rejected, (state, { payload }) => {
        state.pendingCountRequests = Math.max(0, state.pendingCountRequests - 1);
        state.countsLoading = state.pendingCountRequests > 0;
        state.countsError = payload;
      })
      .addCase(getCompanyInactiveTeachersCount.pending, (state) => {
        state.pendingCountRequests += 1;
        state.countsLoading = true;
        state.countsError = null;
      })
      .addCase(getCompanyInactiveTeachersCount.fulfilled, (state, { payload }) => {
        state.pendingCountRequests = Math.max(0, state.pendingCountRequests - 1);
        state.countsLoading = state.pendingCountRequests > 0;
        state.inactiveCount = payload ?? 0;
      })
      .addCase(getCompanyInactiveTeachersCount.rejected, (state, { payload }) => {
        state.pendingCountRequests = Math.max(0, state.pendingCountRequests - 1);
        state.countsLoading = state.pendingCountRequests > 0;
        state.countsError = payload;
      });
  },
});

export const { clearTeachers } = TeacherSlice.actions;
export default TeacherSlice.reducer;

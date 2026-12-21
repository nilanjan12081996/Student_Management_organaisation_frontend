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

const initialState = {
  teachersList: [],
  loading: false,
  error: null,
  message: "",
};

const TeacherSlice = createSlice({
  name: "teachers",
  initialState,
  reducers: {
    clearTeachers: (state) => {
      state.teachersList = [];
      state.error = null;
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
      });
  },
});

export const { clearTeachers } = TeacherSlice.actions;
export default TeacherSlice.reducer;

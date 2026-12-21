import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api from "../store/Api";
import errorHandler from "../store/ErrorHandler";
import { API_ENDPOINTS } from "../config/apiEndpoints";

/**
 * Fallback items mirroring the `sidebar_org` table schema:
 * id, name, short_name, parent_id, status_id, is_active
 */
export const DEFAULT_SIDEBAR_ORG_ITEMS = [
  {
    id: 1,
    name: "Dashboard",
    short_name: "dashboard",
    parent_id: 0,
    status_id: 1,
    is_active: 1,
  },
  {
    id: 2,
    name: "Teachers",
    short_name: "teachers",
    parent_id: 0,
    status_id: 1,
    is_active: 1,
  },
];

const extractSidebarArray = (payload) => {
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.data)) return payload.data;
  if (Array.isArray(payload?.sidebarList)) return payload.sidebarList;
  if (Array.isArray(payload?.sidebar_org)) return payload.sidebar_org;
  if (Array.isArray(payload?.sidebarOrg)) return payload.sidebarOrg;
  if (Array.isArray(payload?.sidebar)) return payload.sidebar;
  if (Array.isArray(payload?.result)) return payload.result;
  if (Array.isArray(payload?.data?.sidebar)) return payload.data.sidebar;
  if (Array.isArray(payload?.data?.list)) return payload.data.list;
  return [];
};

/**
 * Fetch dynamic sidebar items from `sidebar_org`.
 * Endpoint: GET http://localhost:8080/skyware/api/organaisation/sidebar/list
 */
export const getSidebarOrgList = createAsyncThunk(
  "sidebar/getSidebarOrgList",
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get(API_ENDPOINTS.ORGANISATION_SIDEBAR_LIST);
      if (response.status >= 200 && response.status < 300) {
        return extractSidebarArray(response.data);
      }
      return rejectWithValue(errorHandler(response));
    } catch (err) {
      return rejectWithValue(errorHandler(err));
    }
  }
);

const initialState = {
  sidebarList: [],
  loading: false,
  error: null,
};

const SidebarSlice = createSlice({
  name: "sidebar",
  initialState,
  reducers: {
    setSidebarList: (state, { payload }) => {
      state.sidebarList = Array.isArray(payload) ? payload : [];
    },
    clearSidebarList: (state) => {
      state.sidebarList = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getSidebarOrgList.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getSidebarOrgList.fulfilled, (state, { payload }) => {
        state.loading = false;
        state.sidebarList = Array.isArray(payload) ? payload : [];
      })
      .addCase(getSidebarOrgList.rejected, (state, { payload }) => {
        state.loading = false;
        state.error = payload;
      });
  },
});

export const { setSidebarList, clearSidebarList } = SidebarSlice.actions;
export default SidebarSlice.reducer;

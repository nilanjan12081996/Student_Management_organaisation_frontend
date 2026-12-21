import { configureStore } from "@reduxjs/toolkit";
import AuthSlice from "../Reducer/AuthSlice";
import CompanySlice from "../Reducer/CompanySlice";
import SidebarSlice from "../Reducer/SidebarSlice";
import TeacherSlice from "../Reducer/TeacherSlice";

const store = configureStore({
  reducer: {
    auth: AuthSlice,
    company: CompanySlice,
    sidebar: SidebarSlice,
    teachers: TeacherSlice,
  },
  devTools: import.meta.env.DEV,
});

export default store;

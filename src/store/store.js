import { configureStore } from "@reduxjs/toolkit";
import AuthSlice from "../Reducer/AuthSlice";
import CompanySlice from "../Reducer/CompanySlice";

const store = configureStore({
  reducer: {
    auth: AuthSlice,
    company: CompanySlice,
  },
  devTools: import.meta.env.DEV,
});

export default store;

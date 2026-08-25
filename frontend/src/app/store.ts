import { configureStore } from "@reduxjs/toolkit";

import authReducer from "../features/auth/authSlice";
import linksReducer from "../features/links/linksSlice";
import designReducer from "../features/design/designSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    links: linksReducer,

    design: designReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;

export type AppDispatch = typeof store.dispatch;

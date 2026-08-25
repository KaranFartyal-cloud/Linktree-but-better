import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface User {
  _id: string;

  name: string;

  email: string;

  authProvider: "local" | "google";

  avatar?: string;

  instagram?: string;
}

// ===============================
// STATE
// ===============================

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
}

// ===============================
// INITIAL STATE
// ===============================

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  loading: true,
};

// ===============================
// SLICE
// ===============================
const authSlice = createSlice({
  name: "auth",

  initialState,

  reducers: {
    setUser: (state, action: PayloadAction<User>) => {
      state.user = action.payload;

      state.isAuthenticated = true;

      state.loading = false;
    },

    clearUser: (state) => {
      state.user = null;

      state.isAuthenticated = false;

      state.loading = false;
    },

    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
  },
});

export const { setUser, clearUser, setLoading } = authSlice.actions;

export default authSlice.reducer;

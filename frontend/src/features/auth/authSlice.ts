import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

// ===============================
// TYPES
// ===============================

export interface Link {
  _id: string;
  title: string;
  url: string;
  icon: string;
  order: number;
  enabled: boolean;
}

export interface Design {
  theme: string;

  banner: {
    enabled: boolean;
    type: "hero" | "banner";
    variant: "default" | "profile" | "gradient" | "image";

    image: string | null;
    title: string | null;
    subtitle: string | null;
  };

  background: {
    type: "color" | "gradient" | "image";
    value: string;
  };

  textColor: string;

  buttonStyle: "rounded" | "square" | "pill";

  font: string;
}

export interface User {
  _id: string;
  name: string;
  email: string;

  authProvider: "local" | "google";

  links: Link[];

  design: Design;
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

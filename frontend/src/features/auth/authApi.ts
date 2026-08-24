import api from "../../lib/axios";

import { setUser, clearUser } from "./authSlice";

import type { AppDispatch } from "../../app/store";

// =====================================
// GET CURRENT USER
// =====================================

export const getCurrentUser = async (dispatch: AppDispatch) => {
  try {
    const response = await api.get("/api/auth/me");

    dispatch(setUser(response.data.user));

    return response.data.user;
  } catch (error) {
    dispatch(clearUser());

    return null;
  }
};

// =====================================
// LOGIN
// =====================================

export const loginUser = async (
  dispatch: AppDispatch,
  email: string,
  password: string,
) => {
  const response = await api.post("/api/auth/login", {
    email,
    password,
  });

  dispatch(setUser(response.data.user));

  return response.data.user;
};

// =====================================
// SIGNUP
// =====================================

export const signupUser = async (
  dispatch: AppDispatch,
  name: string,
  email: string,
  password: string,
) => {
  const response = await api.post("/api/auth/signup", {
    name,
    email,
    password,
  });

  dispatch(setUser(response.data.user));

  return response.data.user;
};

// =====================================
// LOGOUT
// =====================================

export const logoutUser = async (dispatch: AppDispatch) => {
  await api.post("/api/auth/logout");

  dispatch(clearUser());
};

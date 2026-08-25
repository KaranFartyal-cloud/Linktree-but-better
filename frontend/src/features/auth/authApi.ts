import api from "../../lib/axios";

import { setUser, clearUser, setLoading } from "./authSlice";

import { clearLinks } from "../links/linksSlice";

import { clearDesign } from "../design/designSlice";

import type { AppDispatch } from "../../app/store";

// =====================================
// GET CURRENT USER
// =====================================

export const getCurrentUser = async (dispatch: AppDispatch) => {
  try {
    dispatch(setLoading(true));

    const response = await api.get("/api/auth/me");

    dispatch(setUser(response.data.user));

    return response.data.user;
  } catch {
    dispatch(clearUser());

    return null;
  } finally {
    dispatch(setLoading(false));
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

  console.log(response.data.user);

  return response.data.user;
};

// =====================================
// LOGOUT
// =====================================

export const logoutUser = async (dispatch: AppDispatch) => {
  try {
    // 1. Destroy Passport session
    await api.post("/api/auth/logout");

    // 2. Clear authenticated user
    dispatch(clearUser());

    // 3. Clear user's links
    dispatch(clearLinks());

    // 4. Clear user's design
    dispatch(clearDesign());
  } catch (error) {
    console.error("Logout failed:", error);

    throw error;
  }
};

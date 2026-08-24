import { useEffect } from "react";

import { useAppDispatch } from "../app/hooks";

import { setUser, clearUser, setLoading } from "../features/auth/authSlice";

import api from "../lib/axios";

export default function AuthInitializer() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await api.get("/api/auth/me");
        console.log(response.data);
        dispatch(setUser(response.data.user));
      } catch (error) {
        dispatch(clearUser());
      } finally {
        dispatch(setLoading(false));
      }
    };

    checkAuth();
  }, [dispatch]);

  return null;
}

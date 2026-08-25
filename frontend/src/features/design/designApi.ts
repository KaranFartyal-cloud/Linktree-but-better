import api from "../../lib/axios";

import {
  setDesign,
  setLoading,
  setSaving,
  setError,
  markSaved,
  type Design,
} from "./designSlice";

import type { AppDispatch } from "../../app/store";

// ======================================
// GET DESIGN
// ======================================

export const getDesign = async (dispatch: AppDispatch) => {
  try {
    dispatch(setLoading(true));

    const response = await api.get("/api/user/design");

    dispatch(setDesign(response.data.design));

    return response.data.design;
  } catch (error: any) {
    dispatch(
      setError(error.response?.data?.message || "Failed to load design"),
    );

    throw error;
  } finally {
    dispatch(setLoading(false));
  }
};

// ======================================
// UPDATE DESIGN
// ======================================

export const updateDesign = async (dispatch: AppDispatch, design: Design) => {
  try {
    dispatch(setSaving(true));

    const response = await api.patch("/api/user/design", design);

    dispatch(setDesign(response.data.design));

    dispatch(markSaved());

    return response.data.design;
  } catch (error: any) {
    dispatch(
      setError(error.response?.data?.message || "Failed to save design"),
    );

    dispatch(setSaving(false));

    throw error;
  }
};

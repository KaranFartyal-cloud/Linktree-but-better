import api from "../../lib/axios";

import type { AppDispatch } from "../../app/store";

import {
  setLinks,
  addLink,
  updateLink,
  deleteLink,
  setLoading,
  setError,
  setSaving,
} from "./linksSlice";

// =====================================
// GET LINKS
// =====================================

export const getUserLinks = () => {
  return async (dispatch: AppDispatch) => {
    try {
      dispatch(setLoading(true));

      dispatch(setError(null));

      const response = await api.get("/api/user/links");

      dispatch(setLinks(response.data.links));
    } catch (error: any) {
      dispatch(
        setError(error.response?.data?.message || "Failed to load links"),
      );

      throw error;
    } finally {
      dispatch(setLoading(false));
    }
  };
};

// =====================================
// CREATE LINK
// =====================================

export const createLink = (data: {
  title: string;

  url: string;

  icon?: string | null;
}) => {
  return async (dispatch: AppDispatch) => {
    try {
      dispatch(setSaving(true));

      const response = await api.post("/api/user/links", data);

      dispatch(addLink(response.data.link));

      return response.data.link;
    } catch (error: any) {
      dispatch(
        setError(error.response?.data?.message || "Failed to create link"),
      );

      throw error;
    } finally {
      dispatch(setSaving(false));
    }
  };
};

// =====================================
// UPDATE LINK
// =====================================

export const editLink = (
  id: string,

  data: {
    title?: string;

    url?: string;

    icon?: string | null;

    enabled?: boolean;
  },
) => {
  return async (dispatch: AppDispatch) => {
    try {
      dispatch(setSaving(true));

      const response = await api.patch(`/api/links/${id}`, data);

      dispatch(
        updateLink({
          id,

          data: response.data.link,
        }),
      );

      return response.data.link;
    } catch (error: any) {
      dispatch(
        setError(error.response?.data?.message || "Failed to update link"),
      );

      throw error;
    } finally {
      dispatch(setSaving(false));
    }
  };
};

// =====================================
// DELETE LINK
// =====================================

export const removeLink = (id: string) => {
  return async (dispatch: AppDispatch) => {
    try {
      dispatch(setSaving(true));

      await api.delete(`/api/links/${id}`);

      dispatch(deleteLink(id));
    } catch (error: any) {
      dispatch(
        setError(error.response?.data?.message || "Failed to delete link"),
      );

      throw error;
    } finally {
      dispatch(setSaving(false));
    }
  };
};

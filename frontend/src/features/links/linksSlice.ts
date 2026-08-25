import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

// ===============================
// TYPES
// ===============================

export interface Link {
  _id: string;

  title: string;

  url: string;

  icon: string | null;

  enabled: boolean;

  image?: string | null;
}

// ===============================
// STATE
// ===============================

interface LinksState {
  links: Link[];

  loading: boolean;

  saving: boolean;

  error: string | null;
}

// ===============================
// INITIAL STATE
// ===============================

const initialState: LinksState = {
  links: [],

  loading: false,

  saving: false,

  error: null,
};

// ===============================
// SLICE
// ===============================

const linksSlice = createSlice({
  name: "links",

  initialState,

  reducers: {
    // ---------------------------
    // SET LINKS
    // ---------------------------

    setLinks: (state, action: PayloadAction<Link[]>) => {
      state.links = action.payload;

      state.error = null;
    },

    // ---------------------------
    // ADD LINK
    // ---------------------------

    addLink: (state, action: PayloadAction<Link>) => {
      state.links.push(action.payload);
    },

    // ---------------------------
    // UPDATE LINK
    // ---------------------------

    updateLink: (
      state,
      action: PayloadAction<{
        id: string;

        data: Partial<Link>;
      }>,
    ) => {
      const link = state.links.find((item) => item._id === action.payload.id);

      if (!link) return;

      Object.assign(link, action.payload.data);
    },

    // ---------------------------
    // DELETE LINK
    // ---------------------------

    deleteLink: (state, action: PayloadAction<string>) => {
      state.links = state.links.filter((link) => link._id !== action.payload);
    },

  
    // ---------------------------
    // LOADING
    // ---------------------------

    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },

    // ---------------------------
    // SAVING
    // ---------------------------

    setSaving: (state, action: PayloadAction<boolean>) => {
      state.saving = action.payload;
    },

    // ---------------------------
    // ERROR
    // ---------------------------

    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },

    // ---------------------------
    // CLEAR
    // ---------------------------

    clearLinks: (state) => {
      state.links = [];

      state.loading = false;

      state.saving = false;

      state.error = null;
    },
  },
});

export const {
  setLinks,
  addLink,
  updateLink,
  deleteLink,

  setLoading,
  setSaving,
  setError,
  clearLinks,
} = linksSlice.actions;

export default linksSlice.reducer;

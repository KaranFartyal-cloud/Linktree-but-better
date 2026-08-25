import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface Banner {
  enabled: boolean;

  type: "hero" | "banner";

  variant: "default" | "profile" | "gradient" | "image";

  image: string | null;

  title: string | null;

  subtitle: string | null;
}

export interface Background {
  type: "color" | "gradient" | "image";

  value: string;
}

export interface Design {
  theme: "default" | "minimal" | "dark" | "glass" | "gradient";

  banner: Banner;

  background: Background;

  textColor: string;

  buttonStyle: "rounded" | "square" | "pill";

  font: string;
}

interface DesignState {
  design: Design;

  loading: boolean;

  saving: boolean;

  error: string | null;

  isDirty: boolean;
}

const defaultDesign: Design = {
  theme: "default",

  banner: {
    enabled: false,

    type: "hero",

    variant: "default",

    image: null,

    title: null,

    subtitle: null,
  },

  background: {
    type: "color",

    value: "#ffffff",
  },

  textColor: "#000000",

  buttonStyle: "rounded",

  font: "Inter",
};

const initialState: DesignState = {
  design: defaultDesign,

  loading: false,

  saving: false,

  error: null,

  isDirty: false,
};

const designSlice = createSlice({
  name: "design",

  initialState,

  reducers: {
    // Replace entire design
    setDesign: (state, action: PayloadAction<Design>) => {
      state.design = action.payload;

      state.isDirty = false;

      state.error = null;
    },

    // Change theme
    setTheme: (state, action: PayloadAction<Design["theme"]>) => {
      state.design.theme = action.payload;

      state.isDirty = true;
    },

    // Change background
    setBackground: (state, action: PayloadAction<Background>) => {
      state.design.background = action.payload;

      state.isDirty = true;
    },

    // Change text color
    setTextColor: (state, action: PayloadAction<string>) => {
      state.design.textColor = action.payload;

      state.isDirty = true;
    },

    // Change button style
    setButtonStyle: (state, action: PayloadAction<Design["buttonStyle"]>) => {
      state.design.buttonStyle = action.payload;

      state.isDirty = true;
    },

    // Change font
    setFont: (state, action: PayloadAction<string>) => {
      state.design.font = action.payload;

      state.isDirty = true;
    },

    // Enable/disable banner
    setBannerEnabled: (state, action: PayloadAction<boolean>) => {
      state.design.banner.enabled = action.payload;

      state.isDirty = true;
    },

    // Change banner
    setBanner: (state, action: PayloadAction<Banner>) => {
      state.design.banner = action.payload;

      state.isDirty = true;
    },

    // Update individual banner fields
    updateBanner: (state, action: PayloadAction<Partial<Banner>>) => {
      state.design.banner = {
        ...state.design.banner,
        ...action.payload,
      };

      state.isDirty = true;
    },

    // Saving state
    setSaving: (state, action: PayloadAction<boolean>) => {
      state.saving = action.payload;
    },

    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },

    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },

    // Called after successful API save
    markSaved: (state) => {
      state.isDirty = false;

      state.saving = false;

      state.error = null;
    },
    clearDesign: (state) => {
      state.design = defaultDesign;

      state.loading = false;

      state.saving = false;

      state.error = null;

      state.isDirty = false;
    },
  },
});

export const {
  setDesign,
  setTheme,
  setBackground,
  setTextColor,
  setButtonStyle,
  setFont,
  setBannerEnabled,
  setBanner,
  updateBanner,
  setSaving,
  setLoading,
  setError,
  markSaved,
  clearDesign,
} = designSlice.actions;

export default designSlice.reducer;

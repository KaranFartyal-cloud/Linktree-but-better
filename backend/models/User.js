import mongoose from "mongoose";

const linkSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    url: {
      type: String,
      required: true,
    },

    icon: {
      type: String,
      default: "link",
    },

    order: {
      type: Number,
      default: 0,
    },

    enabled: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true },
);

const designSchema = new mongoose.Schema(
  {
    theme: {
      type: String,
      enum: ["default", "minimal", "dark", "glass", "gradient"],
      default: "default",
    },

    banner: {
      enabled: {
        type: Boolean,
        default: false,
      },

      type: {
        type: String,
        enum: ["hero", "banner"],
        default: "hero",
      },

      variant: {
        type: String,
        enum: ["default", "profile", "gradient", "image"],
        default: "default",
      },

      image: {
        type: String,
        default: null,
      },
    },

    background: {
      type: {
        type: String,
        enum: ["color", "gradient", "image"],
        default: "color",
      },

      value: {
        type: String,
        default: "#ffffff",
      },
    },

    textColor: {
      type: String,
      default: "#000000",
    },

    buttonStyle: {
      type: String,
      enum: ["rounded", "square", "pill"],
      default: "rounded",
    },

    font: {
      type: String,
      default: "Inter",
    },
  },
  { _id: false },
);

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      select: false,
    },

    authProvider: {
      type: String,
      enum: ["local", "google"],
      default: "local",
    },

    googleId: {
      type: String,
      sparse: true,
      unique: true,
    },

    links: {
      type: [linkSchema],
      default: [],
    },

    design: {
      type: designSchema,
      default: () => ({}),
    },
  },

  {
    timestamps: true,
  },
);

const User = mongoose.model("User", userSchema);

export default User;

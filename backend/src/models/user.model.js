import mongoose, { Schema } from "mongoose";

const userSchema = new Schema(
  {
    username: {
      type: String,
      required: true,
      trim: true,
      unique: true,
      lowerCase: true,
      minLength: 1,
      maxLenght: 30,
    },

    password: {
      type: String,
      required: true,
      minLength: 6,
      maxLenght: 20,
    },

    email: {
      type: String,
      required: true,
      trim: true,
      unique: true,
      lowerCase: true,
    },
  },
  {
    timestamps: true,
  },
);

export const User = mongoose.model("User", userSchema);

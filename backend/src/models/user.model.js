import mongoose, { Schema } from "mongoose";
import bcrypt from "bcrypt";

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

// before saving password we are hashing it
userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;
  this.password = await bcrypt.hash(this.password, 10);
});

//compare passwords
userSchema.methods.comparePassword = async function (password) {
  return await bcrypt.compare(password, this.password);
};
export const User = mongoose.model("User", userSchema);

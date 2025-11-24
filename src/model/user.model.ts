import mongoose, { Document, Schema } from "mongoose";

export interface iUser extends Document {
  name: string;
  email: string;
  password: string;
  isVerified: boolean;
  createdAt: Date;
}

const UserSchema: Schema = new Schema({
  name: { type: String, required: true },
  email: {
    type: String,
    required: [true, "Email is required"],
    unique: true,
    match: [/.+\@.+\..+/, "Please use a valid Email."],
  },
  password: { type: String, required: true },
  isVerified: { type: Boolean, required: true },
  createdAt: { type: Date, default: Date.now },
});
const User =
  (mongoose.models.User as mongoose.Model<iUser>) ||
  mongoose.model<iUser>("User", UserSchema);
export default User;

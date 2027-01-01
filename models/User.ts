import mongoose, {
  type InferSchemaType,
  type Model,
} from "mongoose";

const schema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 50 },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: { type: String, required: true },
  },
  { timestamps: true },
);

type User = InferSchemaType<typeof schema>;

const UserModel =
  (mongoose.models.User as Model<User> | undefined) ??
  mongoose.model<User>("User", schema);

export default UserModel;

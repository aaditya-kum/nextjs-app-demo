import mongoose, {
  type InferSchemaType,
  type Model,
} from "mongoose";

const schema = new mongoose.Schema({
  key: { type: String, required: true, unique: true },
  count: { type: Number, default: 0 },
  expiresAt: { type: Date, required: true, expires: 0 },
});

type RateLimitDocument = InferSchemaType<typeof schema>;

const RateLimitModel =
  (mongoose.models.RateLimit as Model<RateLimitDocument> | undefined) ??
  mongoose.model<RateLimitDocument>("RateLimit", schema);

export default RateLimitModel;

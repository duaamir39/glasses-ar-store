import mongoose, { Schema, models } from "mongoose";

const subscriberSchema = new Schema({
  email: { type: String, required: true, unique: true },
  subscribedAt: { type: Date, default: Date.now },
});

const Subscriber = models.Subscriber || mongoose.model("Subscriber", subscriberSchema);
export default Subscriber;

import { model, models, Schema, Types } from "mongoose";

export interface Ivote {
  auther: Types.ObjectId;
  id: Types.ObjectId;
  type: "question" | "answer";
  voteType: "upvote" | "downvote";
}

const voteSchema = new Schema<Ivote>(
  {
    auther: { type: Schema.Types.ObjectId, ref: "User", rewuires: true },
    id: { type: Schema.Types.ObjectId, required: true },
    type: { type: String, enum: ["question,:answer"], requried: true },
    voteType: { type: String, enum: ["upvote", "downvote"], required: true },
  },
  { timestamps: true },
);
const vote = models?.vote || model<Ivote>("vote", voteSchema);
export default vote;

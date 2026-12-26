import { model, models, Schema, Types } from "mongoose";

export interface Interaction {
  user: Types.ObjectId;
  action: String;
  actionId: Types.ObjectId;
  actionType: "question" | "answer";
}

const InteractionSchema = new Schema<Interaction>(
  {
    user: { type: Schema.Types.ObjectId, required: true },
    action: { type: String, required: true },
    actionId: { type: Schema.Types.ObjectId, required: true },
    actionType: { type: String, enum: ["question", "answer"], required: true },
  },
  { timestamps: true },
);
const Interaction =
  models?.Interaction || model<Interaction>("Interaction", InteractionSchema);
export default Interaction;

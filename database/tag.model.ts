import { models, model, Schema, Types } from "mongoose";

export interface ITag {
  name: string;
  questions: number;
}

const TagSchema = new Schema<ITag>(
  {
    name: { String, required: true, unique: true },
    questions: { type: Number, defaulte: 0 },
  },
  { timestamps: true },
);
const Tag = models?.Tag || model<ITag>("Tag", TagSchema);
export default Tag;

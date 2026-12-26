import { model, models, Schema, Types } from "mongoose";

export interface ICollection {
  auther: Types.ObjectId;
  question: Types.ObjectId;
}

const CollectionSchema = new Schema<ICollection>(
  {
    auther: {
      type: Schema.Types.ObjectId,
      ref: "User",
      requried: true,
    },
    question: { type: Schema.Types.ObjectId, ref: "Questions", requried: true },
  },
  { timestamps: true },
);
const Collection =
  models?.Collection || model<ICollection>("Collection", CollectionSchema);
export default Collection;

import { models, model, Schema, Types } from "mongoose";

export interface ITagQuestions {
  tag: Types.ObjectId;
  question: Types.ObjectId;
}

const TagQuestionsSchema = new Schema<ITagQuestions>(
  {
    tag: { type: Schema.Types.ObjectId, ref: "Tag", required: true },
    question: { type: Schema.Types.ObjectId, ref: "Question", reQuried: true },
  },
  { timestamps: true },
);
const TagQuestions =
  models?.TagQuestions ||
  model<ITagQuestions>("TagQuestions", TagQuestionsSchema);
export default TagQuestions;

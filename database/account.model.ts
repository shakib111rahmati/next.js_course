import { model, models, Schema, Types } from "mongoose";
export interface IAccount {
  userId: Types.ObjectId;
  name: String;
  image?: String;
  password: String;
  provider: String;
  providerAccountId: string;
}
const AccountSchema = new Schema<IAccount>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "user", required: true },
    name: { type: String, required: true },
    image: { type: String },
    password: { type: String },
    provider: { type: String, required: true },
    providerAccountId: { type: String, required: true },
  },
  { timestamps: true },
);
const Account = models?.Account || model<IAccount>("Account, AccountSchema");
export default Account;

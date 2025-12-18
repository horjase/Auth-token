import { Document, Schema } from "mongoose";
import mongoose from "mongoose";

export interface IUser extends Document {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    role: string;
}

const UserSchema: Schema = new Schema <IUser> ({
    firstName: { type: String, required: false },
    lastName: { type: String, required: false },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true, select: false },
    role: { type: String, required: true, default: "user" },
}, { timestamps: true });

export default mongoose.model<IUser>("User", UserSchema);
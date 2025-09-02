import { Schema, model, Document } from 'mongoose';

export interface IUser extends Document {
email: string;
name?: string;
dob:string;
isGoogle?: boolean;
otp?: string | null;
otpExpires?: Date | null;
}


const UserSchema = new Schema<IUser>({
email: { type: String, required: true, unique: true },
name: { type: String },
dob: {type:String},
isGoogle: { type: Boolean, default: false },
otp: { type: String, default: null },
otpExpires: { type: Date, default: null },
});


export default model<IUser>('Userauth', UserSchema);
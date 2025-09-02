import { Schema, model, Document, Types } from 'mongoose';


export interface INote extends Document {
user: Types.ObjectId;
text: string;
}


const NoteSchema = new Schema<INote>({
user: { type: Schema.Types.ObjectId, ref: 'Userauth', required: true },
text: { type: String, required: true },
});


export default model<INote>('Note', NoteSchema);
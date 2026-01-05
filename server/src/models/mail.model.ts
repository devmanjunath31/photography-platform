// src/models/ContactMessage.ts

import mongoose, { Document, Schema } from 'mongoose';

export interface IContactMessage extends Document {
    fullName: string;
    email: string;
    subject: string;
    message: string;
    service: string;
}

const ContactMessageSchema: Schema = new Schema({
    fullName: { type: String, required: true },
    email: { type: String, required: true },
    subject: { type: String, default: 'No Subject' },
    service: {type: String},
    message: { type: String, required: true }
});
export default mongoose.model<IContactMessage>('ContactMessage', ContactMessageSchema);

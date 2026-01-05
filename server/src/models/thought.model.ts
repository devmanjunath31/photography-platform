import mongoose, { Document, Model, Schema } from 'mongoose';

export interface IThought extends Document {
    name: string;
    opinion: string;
    images: string[];
}

const ThoughtSchema: Schema<IThought> = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    opinion: {
        type: String,
        required: true,
    },
    images: {
        type: [String],
        required: true,
    },
});

const Thought: Model<IThought> = mongoose.model<IThought>('Thought', ThoughtSchema);

export default Thought;
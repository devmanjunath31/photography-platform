import mongoose, { Document, Model, Schema } from 'mongoose';

interface IAttachment {
    files: string[];
}

export interface IResource extends Document {
    images?: IAttachment;
}

const ResourceSchema: Schema<IResource> = new mongoose.Schema({
    images: {
        files: {
            type: [String],
            required: true,
        },
    },
});

const Resource: Model<IResource> = mongoose.model("Resource", ResourceSchema);

export default Resource;
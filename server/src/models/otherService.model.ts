import mongoose, { Document, Model, Schema } from 'mongoose';

interface IOtherServiceFiles {
    url: string;
}

export interface IOtherService extends Document {
    name: string;
    description: string;
    files: IOtherServiceFiles[];
}

const OtherServiceSchema: Schema<IOtherService> = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    files: [{
        url: {
            type: String,
            required: true,
        },
    }],
}, {
    timestamps: true,
});

const Service: Model<IOtherService> = mongoose.model("OtherService", OtherServiceSchema);

export default Service;
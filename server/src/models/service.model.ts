import mongoose, { Document, Model, Schema } from 'mongoose';

interface IServiceImage {
    url: string;
}

export interface IService extends Document {
    name: string;
    images: IServiceImage[];
}

const ServiceSchema: Schema<IService> = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    images: [{
        url: {
            type: String,
            required: true,
        },
    }],
}, {
    timestamps: true,
});

const Service: Model<IService> = mongoose.model("Service", ServiceSchema);

export default Service;
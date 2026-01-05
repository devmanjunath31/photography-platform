import mongoose, { Document, Schema, Model } from 'mongoose';

interface IClientAlbum extends Document {
    serviceId: mongoose.Types.ObjectId;
    clientName: string;
    clientAvatar: string;
    video: { url: string }[];
    images: { url: string }[];
}

const ClientAlbumSchema: Schema<IClientAlbum> = new mongoose.Schema({
    serviceId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Service',
        required: true,
    },
    clientName: {
        type: String
    },
    clientAvatar: {
        type: String
    },
    video: [
        {
            url: {
                type: String,
                required: true,
            }
        }
    ],
    images: [
        {
            url: {
                type: String,
                required: true,
            }
        }
    ]
});

const ClientAlbum: Model<IClientAlbum> = mongoose.model<IClientAlbum>('ClientAlbum', ClientAlbumSchema);
export default ClientAlbum;
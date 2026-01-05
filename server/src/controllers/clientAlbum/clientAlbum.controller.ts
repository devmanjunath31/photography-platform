import { Request, Response, NextFunction } from 'express';
import ErrorHandler from '../../utils/ErrorHandler';
import { uploadToS3 } from '../../utils/s3Utils';
import ClientAlbum from '../../models/clientAlbum.model';


// Add a new client album
export const addClientAlbum = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { serviceId, clientName } = req.body;

        // req.files is an object with keys as field names and values as arrays of files
        const files = req.files as { [fieldname: string]: Express.Multer.File[] };

        // Ensure images and videos are extracted properly
        const imageFiles = files.images || [];
        const videoFiles = files.videos || [];

        if (!serviceId) {
            return next(new ErrorHandler('Service ID is required', 400));
        }

        // Upload images to S3
        const imageUrls = await Promise.all(imageFiles.map(async (file) => {
            const s3Url = await uploadToS3(file.buffer, file.originalname, 'client-album/images');
            return { url: s3Url };
        }));

        // Upload videos to S3
        const videoUrls = await Promise.all(videoFiles.map(async (file) => {
            const s3Url = await uploadToS3(file.buffer, file.originalname, 'client-album/videos');
            return { url: s3Url };
        }));

        const newAlbum = await ClientAlbum.create({
            serviceId,
            clientName,
            images: imageUrls,
            video: videoUrls
        });

        res.status(201).json({ status: true, data: newAlbum, message: 'Client album created successfully' });
    } catch (e: any) {
        next(new ErrorHandler(e.message, e.statusCode || 500));
    }
};


// Get client albums by service ID
export const getClientAlbumsByService = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { serviceId } = req.params;

        const albums = await ClientAlbum.find({ serviceId });

        if (!albums) {
            return next(new ErrorHandler('No albums found for this service', 404));
        }

        res.status(200).json({ status: true, data: albums, message: 'Client albums fetched successfully' });
    } catch (e: any) {
        next(new ErrorHandler(e.message, e.statusCode || 500));
    }
};

// Get client albums by service ID
export const getClient = async (req: Request, res: Response, next: NextFunction) => {
    try {

        const albums = await ClientAlbum.find();

        if (!albums) {
            return next(new ErrorHandler('No albums found for this service', 404));
        }

        res.status(200).json({ status: true, data: albums, message: 'Client albums fetched successfully' });
    } catch (e: any) {
        next(new ErrorHandler(e.message, e.statusCode || 500));
    }
};

// Update a client album
export const updateClientAlbum = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params;
        const { serviceId, clientName } = req.body;

        const album = await ClientAlbum.findById(id);

        if (!album) {
            return next(new ErrorHandler('Client album not found', 404));
        }


        // req.files is an object with keys as field names and values as arrays of files
        const files = req.files as { [fieldname: string]: Express.Multer.File[] };

        // Ensure images and videos are extracted properly
        const imageFiles = files.images || [];
        const videoFiles = files.videos || [];

        if (!serviceId) {
            return next(new ErrorHandler('Service ID is required', 400));
        }

        // Upload images to S3
        const imageUrls = await Promise.all(imageFiles.map(async (file) => {
            const s3Url = await uploadToS3(file.buffer, file.originalname, 'client-album/images');
            return { url: s3Url };
        }));

        // Upload videos to S3
        const videoUrls = await Promise.all(videoFiles.map(async (file) => {
            const s3Url = await uploadToS3(file.buffer, file.originalname, 'client-album/videos');
            return { url: s3Url };
        }));

        if (serviceId) {
            album.serviceId = serviceId;
        }

        if (clientName){
            album.clientName = clientName;
        }

        if (imageUrls.length > 0) {
            album.images.push(...imageUrls);
        }

        if (videoUrls.length > 0) {
            album.video.push(...videoUrls);
        }

        await album.save();

        res.status(200).json({ status: true, data: album, message: 'Client album updated successfully' });
    } catch (e: any) {
        next(new ErrorHandler(e.message, e.statusCode || 500));
    }
};

// Delete a client album
export const deleteClientAlbum = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params;

        const album = await ClientAlbum.findById(id);

        if (!album) {
            return next(new ErrorHandler('Client album not found', 404));
        }

        await album.deleteOne();

        res.status(200).json({ status: true, message: 'Client album deleted successfully' });
    } catch (e: any) {
        next(new ErrorHandler(e.message, e.statusCode || 500));
    }
};
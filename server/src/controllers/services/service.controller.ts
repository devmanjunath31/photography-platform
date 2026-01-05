import { Request, Response, NextFunction } from "express";
import ErrorHandler from "../../utils/ErrorHandler";
import { deleteImage, uploadToS3 } from "../../utils/s3Utils";
import Service from "../../models/service.model";
import OtherService from "../../models/otherService.model";

//Service-section -----------------------------------start-----------------------
export const addService = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { name } = req.body;
        const images = req.files as Express.Multer.File[];

        if (!name) {
            return next(new ErrorHandler('Service name is required', 400));
        }

        const imageUrls = await Promise.all(images.map(async (file) => {
            const s3Url = await uploadToS3(file.buffer, file.originalname, 'services');
            return { url: s3Url };
        }));

        const newService = new Service({
            name,
            images: imageUrls
        });

        await newService.save();

        res.status(201).json({ status: true, data: newService, message: 'Service added successfully' });
    } catch (e: any) {
        next(new ErrorHandler(e.message, e.statusCode || 500));
    }
};

export const getServices = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const services = await Service.find();

        res.status(200).json({ status: true, data: services, message: 'Services fetched successfully' });
    } catch (e: any) {
        next(new ErrorHandler(e.message, e.statusCode || 500));
    }
};

export const updateService = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params;
        const { name } = req.body;
        const images = req.files as Express.Multer.File[];

        const service = await Service.findById(id);

        if (!service) {
            return next(new ErrorHandler('Service not found', 404));
        }

        const newImageUrls = await Promise.all(images.map(async (file) => {
            const s3Url = await uploadToS3(file.buffer, file.originalname, 'services');
            return { url: s3Url };
        }));

        if (name) {
            service.name = name;
        }

        if (newImageUrls.length > 0) {
            service.images.push(...newImageUrls);
        }

        await service.save();

        res.status(200).json({ status: true, data: service, message: 'Service updated successfully' });
    } catch (e: any) {
        next(new ErrorHandler(e.message, e.statusCode || 500));
    }
};


export const deleteService = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params;

        const service = await Service.findById(id);

        if (!service) {
            return next(new ErrorHandler('Service not found', 404));
        }

        const deletePromises = service.images.map(async (image) => {
            await deleteImage(image.url);
        });

        await Promise.all(deletePromises);
        await Service.findByIdAndDelete(id);

        res.status(200).json({ status: true, message: 'Service deleted successfully' });
    } catch (e: any) {
        next(new ErrorHandler(e.message, e.statusCode || 500));
    }
};




//Other-Service-section -----------------------------------start-----------------------
export const addOtherService = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { name, description } = req.body;
        const files = req.files as Express.Multer.File[];

        if (!name || !description) {
            return next(new ErrorHandler("Name and description are required", 400));
        }

        // Upload each file to S3 and save the URLs
        const fileUrls = await Promise.all(
            files.map(async (file) => {
                const s3Url = await uploadToS3(file.buffer, file.originalname, "other-services");
                return { url: s3Url };
            })
        );

        const newOtherService = new OtherService({
            name,
            description,
            files: fileUrls,
        });

        await newOtherService.save();

        res.status(201).json({ status: true, data: newOtherService, message: "Other Service added successfully" });
    } catch (e: any) {
        next(new ErrorHandler(e.message, e.statusCode || 500));
    }
};

// Get all Other Services
export const getOtherServices = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const otherServices = await OtherService.find();

        res.status(200).json({ status: true, data: otherServices, message: "Other Services fetched successfully" });
    } catch (e: any) {
        next(new ErrorHandler(e.message, e.statusCode || 500));
    }
};

// Update an Other Service by ID
export const updateOtherService = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params;
        const { name, description } = req.body;
        const files = req.files as Express.Multer.File[];

        const otherService = await OtherService.findById(id);
        if (!otherService) {
            return next(new ErrorHandler("Other Service not found", 404));
        }

        // Upload new files to S3 and add to the files array
        const newFileUrls = await Promise.all(
            files.map(async (file) => {
                const s3Url = await uploadToS3(file.buffer, file.originalname, "other-services");
                return { url: s3Url };
            })
        );

        // Update fields if provided
        if (name) otherService.name = name;
        if (description) otherService.description = description;
        if (newFileUrls.length > 0) otherService.files.push(...newFileUrls);

        await otherService.save();

        res.status(200).json({ status: true, data: otherService, message: "Other Service updated successfully" });
    } catch (e: any) {
        next(new ErrorHandler(e.message, e.statusCode || 500));
    }
};

// Delete an Other Service by ID
export const deleteOtherService = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params;

        const otherService = await OtherService.findById(id);
        if (!otherService) {
            return next(new ErrorHandler("Other Service not found", 404));
        }

        // Delete associated files from S3
        const deletePromises = otherService.files.map(async (file) => {
            await deleteImage(file.url);
        });

        await Promise.all(deletePromises);
        await OtherService.findByIdAndDelete(id);

        res.status(200).json({ status: true, message: "Other Service deleted successfully" });
    } catch (e: any) {
        next(new ErrorHandler(e.message, e.statusCode || 500));
    }
};

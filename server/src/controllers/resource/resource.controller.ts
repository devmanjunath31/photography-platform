import { Request, Response, NextFunction } from "express";
import ErrorHandler from "../../utils/ErrorHandler";
import { imageAdd } from "../../services/resource.service";
import Resource from "../../models/resource.model";
import { deleteImage } from "../../utils/s3Utils";



//Popular Images Crud api ---------- Start------------------------------------
export const addImages = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const images = req.files as Express.Multer.File[];

        if(!images){
            return next(new ErrorHandler('Image not found', 404));
        }
        console.log("images", images)
        const imageUrls = await imageAdd(images);

        const newResource = new Resource({
            images: {
                files: imageUrls,
            },
        });
        await newResource.save();

        res.status(200).json({ status: true, data: newResource, message: 'Images added' });
    } catch (e: any) {
        next(new ErrorHandler(e.message, e.statusCode || 500));
    }
};


export const getImages = async (req: Request, res: Response, next: NextFunction) => {
    try {

        const resources = await Resource.find();

        const allImages = resources.map(resource => ({
            id: resource._id,
            images: resource.images?.files
        }));

        res.status(200).json({ status: true, data: allImages, message: 'Images fetched successfully' });
    } catch (e: any) {
        next(new ErrorHandler(e.message, e.statusCode || 500));
    }
};


export const delImages = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params;
        const resource = await Resource.findById(id);
        console.log(resource)

        if (!resource) {
            return next(new ErrorHandler('Resource not found', 404));
        }

        const deletePromises = resource.images?.files.map(async (url: string) => {
            await deleteImage(url);
        });

        await Resource.findByIdAndDelete(id);

        res.status(200).json({ status: true, message: 'Images deleted successfully' });
    } catch (e: any) {
        next(new ErrorHandler(e.message, e.statusCode || 500));
    }
};


//------------------------------------END-------------------------------------------------
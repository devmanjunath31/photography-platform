import { Request, Response, NextFunction } from "express";
import { sendApiResponse } from "../../middleware/response";
import ErrorHandler from "../../utils/ErrorHandler";
import { uploadToS3 } from "../../utils/s3Utils";
import Thought from "../../models/thought.model";



//thought section
export const addThought = async (req: Request, res: Response, next: NextFunction) => {
    try {
        console.log("req", req.body)
        const { name, opinion } = req.body;
        const images = req.files as Express.Multer.File[];

        if (!name || !opinion || !images || images.length === 0) {
            return res.status(400).json({ status: false, message: 'Name, note, and at least one image are required' });
        }

        const uploadPromises = images.map(async (file) => {
            const s3Url = await uploadToS3(file.buffer, file.originalname, 'Opinion');
            return s3Url;
        });
        const s3Urls = await Promise.all(uploadPromises);

        const newThought = new Thought({
            name,
            opinion,
            images: s3Urls
        });

        await newThought.save();

        res.status(200).json({ status: true, data: newThought, message: 'Thought added successfully' });
    } catch (e: any) {
        next(new ErrorHandler(e.message, e.statusCode || 500));
    }
};

export const getThought = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const opinion = await Thought.find();
        sendApiResponse(res, { status: true, data: { opinion }, message: 'thought_fetched' });
    } catch (e: any) {
        next(new ErrorHandler(e.message, e.statusCode || 500));
    }
};


export const updateThought = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params;
        const { name, opinion } = req.body;
        const images = req.files as Express.Multer.File[];

        const thought = await Thought.findById(id);

        if (!thought) {
            return next(new ErrorHandler("Thought not found", 404));
        }

        const uploadPromises = images.map(async (file) => {
            const s3Url = await uploadToS3(file.buffer, file.originalname, 'Opinion');
            return s3Url;
        });

        const s3Urls = await Promise.all(uploadPromises);

        if (name) thought.name = name;
        if (opinion) thought.opinion = opinion;
        if (s3Urls.length > 0) {
            thought.images = s3Urls;
        }

        await thought.save();

        sendApiResponse(res, { status: true, data: { thought }, message: 'thought_updated' });
    } catch (e: any) {
        next(new ErrorHandler(e.message, e.statusCode || 500));
    }
};


export const delThought = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params;
        console.log("oid", id)
        const result = await Thought.deleteOne({ _id: id });
        if (result.deletedCount === 0) {
            return next(new ErrorHandler("Thought not found", 404));
        }
        sendApiResponse(res, { status: true, data: {}, message: 'thought_deleted' });
    } catch (e: any) {
        next(new ErrorHandler(e.message, e.statusCode || 500));
    }
};
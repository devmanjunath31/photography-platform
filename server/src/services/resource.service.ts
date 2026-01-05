import { uploadToS3 } from "../utils/s3Utils";


export const imageAdd = async (images: Express.Multer.File[]): Promise<string[]> => {
    try {
        
        if (images && images.length > 0) {
            const uploadPromises = images.map(async (file) => {
                const s3Url = await uploadToS3(file.buffer, file.originalname, 'Images');
                return s3Url;
            });
            const s3Urls = await Promise.all(uploadPromises);
            return s3Urls;
        }
        return [];
    } catch (e) {
        throw e;
    }
}
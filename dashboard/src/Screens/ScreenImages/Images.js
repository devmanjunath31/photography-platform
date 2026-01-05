// src/components/Images.js
import React, { useEffect, useState } from 'react';
import { Box, Pagination, Dialog, DialogTitle, DialogActions, Button } from '@mui/material';
import ImagesComponent from 'src/components/Cards/Images';
import { useDispatch, useSelector } from 'react-redux';
import { fetchImages, deleteImage } from 'src/store/slices/imagesSlice';
import CreateImages from './createImages';

const ImagesScree = () => {
    const dispatch = useDispatch();
    const { images, loading, error } = useSelector((state) => state.images);
    const [page, setPage] = useState(1);
    const imagesPerPage = 9;
    
    // State for delete confirmation dialog
    const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
    const [imageToDelete, setImageToDelete] = useState(null); // Store the ID of the image to delete

    useEffect(() => {
        dispatch(fetchImages()); // Fetch images on component mount
    }, [dispatch]);

    const handlePageChange = (event, value) => {
        setPage(value);
    };

    const handleEdit = (index) => {
        console.log(`Edit button clicked on card ${index}`);
    };

    const handleDeleteConfirmation = (imageId) => {
        setImageToDelete(imageId);
        setOpenDeleteDialog(true); // Open the confirmation dialog
    };

    const handleDelete = () => {
        dispatch(deleteImage(imageToDelete)); // Dispatch the delete action
        setOpenDeleteDialog(false); // Close the dialog
        setImageToDelete(null); // Clear the image ID
    };

    const indexOfLastImage = page * imagesPerPage;
    const indexOfFirstImage = indexOfLastImage - imagesPerPage;
    const currentImages = images.flatMap((imgItem) => {
        if (Array.isArray(imgItem.images)) {
            return imgItem.images.map((imgUrl) => ({
                id: imgItem.id,
                url: imgUrl
            }));
        }
        return [];
    });

    const paginatedImages = currentImages.slice(indexOfFirstImage, indexOfLastImage);

    return (
        <>
            <CreateImages /> {/* This component handles image creation */}
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: 4 }}>
                {loading ? (
                    <p>Loading...</p>
                ) : error ? (
                    <p>{error}</p>
                ) : (
                    <>
                        <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 4 }}>
                            {paginatedImages.map((image, index) => (
                                <ImagesComponent
                                    key={image.id} // Use the correct key
                                    imageUrl={image.url}
                                    onEdit={() => handleEdit(index)}
                                    onDelete={() => handleDeleteConfirmation(image.id)} // Pass image ID
                                />
                            ))}
                        </Box>
                        <Pagination
                            count={Math.ceil(currentImages.length / imagesPerPage)} // Update count to use currentImages
                            page={page}
                            onChange={handlePageChange}
                            shape="rounded"
                            sx={{ marginTop: 3 }}
                        />
                    </>
                )}
            </Box>
            
            {/* Delete Confirmation Dialog */}
            <Dialog open={openDeleteDialog} onClose={() => setOpenDeleteDialog(false)}>
                <DialogTitle>Confirm Delete</DialogTitle>
                <DialogActions>
                    <Button onClick={() => setOpenDeleteDialog(false)} color="secondary">
                        Cancel
                    </Button>
                    <Button onClick={handleDelete} color="primary">
                        Delete
                    </Button>
                </DialogActions>
            </Dialog>
        </>
    );
};

export default ImagesScree;

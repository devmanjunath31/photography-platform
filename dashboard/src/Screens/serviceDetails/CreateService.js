import React, { useState, useEffect } from 'react';
import { Box, Button, TextField, Input } from '@mui/material';

const CreateService = ({ serviceTitle = '', existingImages = [], onUpdate }) => {
    const [title, setTitle] = useState(serviceTitle);
    const [images, setImages] = useState([]); // Store selected images
    const [currentImages, setCurrentImages] = useState(existingImages); // To track existing images

    // Initialize values on the first render only
    useEffect(() => {
        setTitle(serviceTitle);
        setCurrentImages(existingImages);
    }, []); // Empty dependency array to run only once on mount

    const handleImageChange = (e) => {
        setImages(e.target.files); // Store the selected image files
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        
        // Create form data and append files
        const formData = new FormData();
        formData.append('name', title);

        Array.from(images).forEach((image) => {
            formData.append('images', image); // Multiple images added
        });

        // Pass the formData to the parent (which will call the action)
        onUpdate(formData);
    };

    return (
        <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <TextField
                label="Service Title"
                variant="outlined"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                InputLabelProps={{ shrink: true }} // Ensures the label stays above input
                fullWidth
                margin="dense"
            />
            <Input
                type="file"
                inputProps={{ multiple: true }} // Allow multiple image files
                onChange={handleImageChange}
            />
            {currentImages.length > 0 && (
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                    {currentImages.map((img, index) => (
                        <img
                            key={index}
                            src={img.url}
                            alt="Service"
                            style={{ width: 100, height: 100, objectFit: 'cover' }}
                        />
                    ))}
                </Box>
            )}
            <Button variant="contained" type="submit">
                {serviceTitle ? 'Update Service' : 'Add Service'}
            </Button>
        </Box>
    );
};

export default CreateService;

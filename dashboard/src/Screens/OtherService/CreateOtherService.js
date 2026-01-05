import React, { useState, useEffect } from 'react';
import { Box, Button, TextField, Input } from '@mui/material';

const CreateOtherService = ({ initialData = null, onUpdate }) => {
    const [name, setName] = useState(initialData?.name || ''); // Use an empty string if initialData is null
    const [description, setDescription] = useState(initialData?.name || ''); // Use an empty string if initialData is null
    const [images, setImages] = useState([]); // For new images added
    const [currentImages, setCurrentImages] = useState(initialData?.images || []); // Use an empty array if no initial images

    useEffect(() => {
        if (initialData) {
            setName(initialData.name || '');
            setDescription(initialData.description || '');
            setCurrentImages(initialData.images || []);
        }
    }, [initialData]); // Update only when initialData changes

    const handleImageChange = (e) => {
        setImages(e.target.files); // Store selected images
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Create form data and append fields
        const formData = new FormData();
        formData.append('name', name);
        formData.append('description', description);

        Array.from(images).forEach((image) => {
            formData.append('files', image);
        });

        // Pass the formData to the parent
        onUpdate(formData);
    };

    return (
        <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <TextField
                label="Service Title"
                variant="outlined"
                value={name}
                onChange={(e) => setName(e.target.value)}
                InputLabelProps={{ shrink: true }}
                fullWidth
                margin="dense"
            />
            <TextField
                label="Description"
                variant="outlined"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                InputLabelProps={{ shrink: true }}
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
                {initialData ? 'Update Service' : 'Add Service'}
            </Button>
        </Box>
    );
};

export default CreateOtherService;


import React, { useState, useEffect } from 'react';
import { Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, IconButton, TextField, Typography } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import PhotoCamera from '@mui/icons-material/PhotoCamera';

const CreateTestimonials = ({ onAdd, editingTestimonial }) => {
    const [open, setOpen] = useState(false);
    const [selectedFile, setSelectedFile] = useState(null);
    const [preview, setPreview] = useState('');
    const [name, setName] = useState('');
    const [opinion, setOpinion] = useState('');
    const [id, setId] = useState(null);

    useEffect(() => {
        if (editingTestimonial) {
            setName(editingTestimonial.fullName);
            setOpinion(editingTestimonial.testimonial);
            setPreview(editingTestimonial.avatarUrl);
            setId(editingTestimonial._id);
            setOpen(true);
        }
    }, [editingTestimonial]);

    const handleClickOpen = () => {
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
        setSelectedFile(null);
        setPreview('');
        setName('');
        setOpinion('');
        setId(null);
    };

    const handleFileChange = (event) => {
        const file = event.target.files[0];
        if (file) {
            setSelectedFile(file);
            setPreview(URL.createObjectURL(file));
        }
    };

    const handleUpload = async () => {
            const formData = new FormData();
            formData.append('name', name);
            formData.append('opinion', opinion);
            if (selectedFile) {
                formData.append('images', selectedFile);
            }
            onAdd({ id, name: name, opinion: opinion, images: selectedFile });
            handleClose();
    };

    return (
        <Box>
            <IconButton color="primary" onClick={handleClickOpen}>
                <AddIcon />
            </IconButton>
            <Dialog open={open} onClose={handleClose}>
                <DialogTitle>{id ? 'Edit Testimonial' : 'Add Testimonial'}</DialogTitle>
                <DialogContent>
                    <TextField
                        label="Name"
                        fullWidth
                        margin="normal"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                    <TextField
                        label="Opinion"
                        fullWidth
                        margin="normal"
                        multiline
                        rows={4}
                        value={opinion}
                        onChange={(e) => setOpinion(e.target.value)}
                    />
                    <Button
                        variant="contained"
                        component="label"
                        startIcon={<PhotoCamera />}
                        sx={{ marginTop: 2 }}
                    >
                        Upload Image
                        <input
                            type="file"
                            hidden
                            accept="image/*"
                            onChange={handleFileChange}
                        />
                    </Button>
                    {preview && (
                        <Box sx={{ marginTop: 2 }}>
                            <Typography>Selected file: {selectedFile?.name}</Typography>
                            <Box
                                component="img"
                                sx={{
                                    marginTop: 2,
                                    width: '100%',
                                    maxHeight: 400,
                                    objectFit: 'contain',
                                }}
                                src={preview}
                                alt="Preview"
                            />
                        </Box>
                    )}
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleClose} color="secondary">
                        Cancel
                    </Button>
                    <Button onClick={handleUpload} color="primary" disabled={!name || !opinion}>
                        {id ? 'Update' : 'Upload'}
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
};

export default CreateTestimonials;

// src/components/CreateAlbum.js
import React, { useEffect, useState } from 'react';
import {
    Typography,
    Button,
    FormControl,
    InputLabel,
    MenuItem,
    Select,
    TextField,
    DialogActions,
    DialogContent,
    DialogTitle,
    Box,
} from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { fetchServices } from 'src/store/slices/serviceSlice';

const CreateAlbum = ({ onUpdate, initialData }) => {
    const dispatch = useDispatch();
    const { services, loading: serviceLoading } = useSelector((state) => state.services);

    // Set initial values based on editing state
    const [selectedServiceId, setSelectedServiceId] = useState(initialData?.serviceId || '');
    const [images, setImages] = useState([]);
    const [videos, setVideos] = useState([]);
    const [clientName, setClientName] = useState(initialData?.clientName || '');

    useEffect(() => {
        dispatch(fetchServices());
    }, [dispatch]);

    const handleServiceChange = (event) => {
        setSelectedServiceId(event.target.value);
    };

    const handleImageChange = (event) => {
        setImages(event.target.files);
    };

    const handleVideoChange = (event) => {
        setVideos(event.target.files);
    };

    const handleFormSubmit = () => {
        if (!selectedServiceId || images.length === 0 || !clientName) {
            alert('Please select a service, enter client name, and upload at least one image.');
            return;
        }

        const formData = new FormData();
        formData.append('clientName', clientName);
        formData.append('serviceId', selectedServiceId);
        Array.from(images).forEach((image) => {
            formData.append('images', image);
        });
        Array.from(videos).forEach((video) => {
            formData.append('videos', video);
        });
        onUpdate(formData);
    };

    return (
        <Box sx={{ display: 'flex', flexDirection: 'column', marginTop: 2 }}>
            <DialogContent>
                <FormControl fullWidth margin="normal">
                    <InputLabel id="service-label">Select Service</InputLabel>
                    <Select
                        labelId="service-label"
                        value={selectedServiceId}
                        onChange={handleServiceChange}
                        disabled={serviceLoading}
                    >
                        {services.map((service) => (
                            <MenuItem key={service._id} value={service._id}>
                                {service.name}
                            </MenuItem>
                        ))}
                    </Select>
                </FormControl>

                <TextField
                    label="Client Name"
                    fullWidth
                    margin="normal"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                />

                <TextField
                    type="file"
                    inputProps={{ multiple: true, accept: 'image/*' }}
                    onChange={handleImageChange}
                    fullWidth
                    margin="normal"
                    label="Upload Images"
                />

                <TextField
                    type="file"
                    inputProps={{ multiple: true, accept: 'video/*' }}
                    onChange={handleVideoChange}
                    fullWidth
                    margin="normal"
                    label="Upload Videos"
                />
            </DialogContent>
            <DialogActions>
                <Button onClick={onUpdate}>Cancel</Button>
                <Button
                    variant="contained"
                    color="primary"
                    onClick={handleFormSubmit}
                    disabled={serviceLoading}
                >
                    {initialData ? 'Update Album' : 'Add Album'}
                </Button>
            </DialogActions>
        </Box>
    );
};

export default CreateAlbum;

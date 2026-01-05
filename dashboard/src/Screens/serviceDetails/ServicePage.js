import React, { useEffect, useState } from 'react';
import { Box, Button, Dialog, DialogTitle, DialogContent, DialogActions, Pagination } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { fetchServices, deleteService, updateService, addService } from 'src/store/slices/serviceSlice';
import CreateService from './CreateService';

const ServicePage = () => {
    const dispatch = useDispatch();
    const { services, loading, error } = useSelector((state) => state.services || { services: [], loading: false, error: null });

    const [page, setPage] = useState(1);
    const servicesPerPage = 9;
    const [openDialog, setOpenDialog] = useState(false);
    const [selectedService, setSelectedService] = useState(null);
    const [isEditing, setIsEditing] = useState(false);

    useEffect(() => {
        dispatch(fetchServices());
    }, [dispatch]);

    const handlePageChange = (event, value) => {
        setPage(value);
    };

    const handleOpenDialog = () => {
        setOpenDialog(true);
        setIsEditing(false);
    };

    const handleCloseDialog = () => {
        setOpenDialog(false);
        setSelectedService(null);
    };

    const handleDeleteService = (serviceId) => {
        dispatch(deleteService(serviceId));
    };

    const handleAddService = (formData) => {
        dispatch(addService(formData));
        handleCloseDialog();
    };

    const handleEditService = (service) => {
        setSelectedService(service);
        setIsEditing(true);
        setOpenDialog(true);
    };

    const handleUpdateService = (formData) => {
        if (selectedService) {
            dispatch(updateService({ id: selectedService._id, serviceData: formData }));
            handleCloseDialog();
        }
    };


    const indexOfLastService = page * servicesPerPage;
    const indexOfFirstService = indexOfLastService - servicesPerPage;
    const currentServices = services.slice(indexOfFirstService, indexOfLastService);

    return (
        <Box sx={{ padding: 4 }}>
            {loading ? (
                <p>Loading...</p>
            ) : error ? (
                <p>{error}</p>
            ) : (
                <Box sx={{ display: 'flex', flexDirection: 'column', marginTop: 2 }}>
                    <Button onClick={handleOpenDialog}>+ Add Service</Button>
                    {currentServices.map((service) => (
                        <Box
                            key={service._id}
                            sx={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                padding: 2,
                                border: '1px solid #ccc',
                                marginBottom: 1,
                            }}
                        >
                            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                {/* Render all images associated with the service */}
                                <Box sx={{ display: 'flex', marginRight: 2 }}>
                                    {service.images.map((image) => (
                                        <img
                                            key={image._id}
                                            src={image.url}
                                            alt={service.name}
                                            style={{ width: 100, height: 100, objectFit: 'cover', marginRight: 8 }}
                                        />
                                    ))}
                                </Box>
                                <span>{service.name}</span>
                            </Box>
                            <Box>
                                <Button onClick={() => handleEditService(service)}>Edit</Button>
                                <Button onClick={() => handleDeleteService(service._id)} color="error">Delete</Button>
                            </Box>
                        </Box>
                    ))}
                    <Pagination
                        count={Math.ceil(services.length / servicesPerPage)}
                        page={page}
                        onChange={handlePageChange}
                        shape="rounded"
                        sx={{ marginTop: 3 }}
                    />
                </Box>
            )}

            <Dialog open={openDialog} onClose={handleCloseDialog}>
                <DialogTitle>{isEditing ? 'Edit Service' : 'Add New Service'}</DialogTitle>
                <DialogContent>
                    <CreateService
                        onUpdate={isEditing ? handleUpdateService : handleAddService}
                        initialData={isEditing ? selectedService : null}
                    />
                </DialogContent>
            </Dialog>
        </Box>
    );
};

export default ServicePage;

import React, { useEffect, useState } from 'react';
import { Box, Button, Dialog, DialogTitle, DialogContent, Pagination } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { fetchOtherServices, deleteOtherService, updateOtherService, addOtherService } from 'src/store/slices/serviceSlice';
import CreateOtherService from './CreateOtherService';

const OtherServicePage = () => {
    const dispatch = useDispatch();
    const { loading, error } = useSelector((state) => state.services || {});

    const [otherServices, setOtherServices] = useState([]);
    const [page, setPage] = useState(1);
    const servicesPerPage = 9;
    const [openDialog, setOpenDialog] = useState(false);
    const [selectedService, setSelectedService] = useState(null);
    const [isEditing, setIsEditing] = useState(false);

    useEffect(() => {
        dispatch(fetchOtherServices()).then((response) => {
            setOtherServices(response.payload); // Assuming your thunk returns payload as response
        });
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

    const handleDeleteService = async (serviceId) => {
        await dispatch(deleteOtherService(serviceId));
        setOtherServices((prevServices) => prevServices.filter((service) => service._id !== serviceId));
    };

    const handleAddService = (formData) => {
        dispatch(addOtherService(formData)).then((response) => {
            setOtherServices((prevServices) => [...prevServices, response.payload]);
        });
        handleCloseDialog();
    };

    const handleEditService = (service) => {
        setSelectedService(service);
        setIsEditing(true);
        setOpenDialog(true);
    };

    const handleUpdateService = (formData) => {
        if (selectedService) {
            dispatch(updateOtherService({ id: selectedService._id, serviceData: formData })).then((response) => {
                setOtherServices((prevServices) =>
                    prevServices.map((service) =>
                        service._id === selectedService._id ? response.payload : service
                    )
                );
            });
            handleCloseDialog();
        }
    };

    const indexOfLastService = page * servicesPerPage;
    const indexOfFirstService = indexOfLastService - servicesPerPage;
    const currentServices = otherServices.slice(indexOfFirstService, indexOfLastService);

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
                            <Box sx={{ display: 'flex', alignItems: 'center', flexDirection:'column' }}>
                                <Box sx={{ display: 'flex', marginRight: 2 }}>
                                {service.files.map((file) => (
                                        file.url.endsWith('.mp4') || file.url.endsWith('.mov') ? (
                                            <video
                                                key={file._id}
                                                src={file.url}
                                                controls
                                                style={{ width: 100, height: 100, objectFit: 'cover', marginRight: 8 }}
                                            />
                                        ) : (
                                            <img
                                                key={file._id}
                                                src={file.url}
                                                alt={service.name}
                                                style={{ width: 100, height: 100, objectFit: 'cover', marginRight: 8 }}
                                            />
                                        )
                                    ))}
                                </Box>
                                <Box>
                                    <span>{service.name}</span>
                                    <span>{service.description}</span>
                                </Box>
                            </Box>
                            <Box>
                                <Button onClick={() => handleEditService(service)}>Edit</Button>
                                <Button onClick={() => handleDeleteService(service._id)} color="error">Delete</Button>
                            </Box>
                        </Box>
                    ))}
                    <Pagination
                        count={Math.ceil(otherServices.length / servicesPerPage)}
                        page={page}
                        onChange={handlePageChange}
                        shape="rounded"
                        sx={{ marginTop: 3 }}
                    />
                </Box>
            )}

            <Dialog open={openDialog} onClose={handleCloseDialog}>
                <DialogTitle>{isEditing ? 'Edit Other Service' : 'Add New Other Service'}</DialogTitle>
                <DialogContent>
                    <CreateOtherService
                        onUpdate={isEditing ? handleUpdateService : handleAddService}
                        initialData={isEditing ? selectedService : null}
                    />
                </DialogContent>
            </Dialog>
        </Box>
    );
};

export default OtherServicePage;

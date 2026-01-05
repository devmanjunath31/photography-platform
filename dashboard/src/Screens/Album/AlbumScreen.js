import React, { useEffect, useState } from 'react';
import { Box, Pagination, Dialog, DialogTitle, DialogContent, Button } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAllAlbums, deleteClientAlbum, updateClientAlbum, addClientAlbum } from 'src/store/slices/clientAlbumSlice';
import CreateAlbum from './CreateAlbum';

const AlbumScreen = () => {
    const dispatch = useDispatch();
    const { clientAlbums, status, error } = useSelector((state) => state.clientAlbums || { clientAlbums: [], status: 'idle', error: null });

    const [page, setPage] = useState(1);
    const albumsPerPage = 9;
    const [openDialog, setOpenDialog] = useState(false);
    const [selectedAlbum, setSelectedAlbum] = useState(null);
    const [isEditing, setIsEditing] = useState(false);

    useEffect(() => {
        const fetchAlbums = async () => {
            try {
                await dispatch(fetchAllAlbums());
            } catch (err) {
                console.error("Failed to fetch albums:", err);
            }
        };
        fetchAlbums();
    }, [dispatch]);

    useEffect(() => {
        console.log("Albums fetched:", clientAlbums); // Log to check the data
    }, [clientAlbums]);

    const handlePageChange = (event, value) => {
        setPage(value);
    };

    const handleOpenDialog = () => {
        setOpenDialog(true);
        setIsEditing(false);
    };

    const handleCloseDialog = () => {
        setOpenDialog(false);
        setSelectedAlbum(null);
    };

    const handleDeleteAlbum = (albumId) => {
        dispatch(deleteClientAlbum(albumId));
    };

    const handleAddAlbum = (formData) => {
        dispatch(addClientAlbum(formData));
        handleCloseDialog();
    };

    const handleEditAlbum = (album) => {
        setSelectedAlbum(album);
        setIsEditing(true);
        setOpenDialog(true);
    };

    const handleUpdateAlbum = (formData) => {
        if (selectedAlbum) {
            dispatch(updateClientAlbum({ id: selectedAlbum._id, formData }));
            handleCloseDialog();
        }
    };

    const indexOfLastAlbum = page * albumsPerPage;
    const indexOfFirstAlbum = indexOfLastAlbum - albumsPerPage;
    const currentAlbums = clientAlbums.slice(indexOfFirstAlbum, indexOfLastAlbum);

    return (
        <Box sx={{ padding: 4 }}>
            {status === 'loading' ? (
                <p>Loading...</p>
            ) : error ? (
                <p>{error}</p>
            ) : (
                <Box sx={{ display: 'flex', flexDirection: 'column', marginTop: 2 }}>
                    <Button onClick={handleOpenDialog}>+ Add Album</Button>
                    {currentAlbums.length > 0 ? (
                        currentAlbums.map((album) => (
                            <Box
                                key={album._id}
                                sx={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    padding: 2,
                                    border: '1px solid #ccc',
                                    marginBottom: 1,
                                }}
                            >
                                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                    <Box sx={{ display: 'flex', marginRight: 2 }}>
                                        {album.images.map((image) => (
                                            <img
                                                key={image._id}
                                                src={image.url}
                                                alt={album.name}
                                                style={{ width: 100, height: 100, objectFit: 'cover', marginRight: 8 }}
                                            />
                                        ))}
                                        {album?.video?.map((video) => (
                                            <video
                                                key={video._id}
                                                src={video.url}
                                                controls
                                                style={{ width: 100, height: 100, objectFit: 'cover', marginRight: 8 }}
                                            />
                                        ))}
                                    </Box>
                                    <Box>
                                        <span>{album.name}</span>
                                        <br />
                                        <span style={{ color: 'black' }}>{album.clientName}</span>
                                    </Box>
                                </Box>
                                <Box>
                                    <Button onClick={() => handleEditAlbum(album)}>Edit</Button>
                                    <Button onClick={() => handleDeleteAlbum(album._id)} color="error">Delete</Button>
                                </Box>
                            </Box>
                        ))
                    ) : (
                        <p>No albums available.</p>
                    )}
                    <Pagination
                        count={Math.ceil(clientAlbums.length / albumsPerPage)}
                        page={page}
                        onChange={handlePageChange}
                        shape="rounded"
                        sx={{ marginTop: 3 }}
                    />
                </Box>
            )}

            <Dialog open={openDialog} onClose={handleCloseDialog}>
                <DialogTitle>{isEditing ? 'Edit Album' : 'Add New Album'}</DialogTitle>
                <DialogContent>
                    <CreateAlbum
                        onUpdate={isEditing ? handleUpdateAlbum : handleAddAlbum}
                        initialData={isEditing ? selectedAlbum : null}
                    />
                </DialogContent>
            </Dialog>
        </Box>
    );
};

export default AlbumScreen;

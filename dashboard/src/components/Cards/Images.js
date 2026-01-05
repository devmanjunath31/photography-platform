import React from 'react';
import { Card, CardMedia, Box, Button } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

const ImagesComponent = ({ imageUrl, onEdit, onDelete }) => {
    return (
        <Card sx={{ position: 'relative', width: 300, height: 200 }}>
            <CardMedia
                component="img"
                height="200"
                image={imageUrl}
                alt="Card background"
            />
            <Box
                sx={{
                    position: 'absolute',
                    bottom: 2,
                    right: 2,
                    backgroundColor: 'white',
                    padding: '4px',
                    display: 'flex',
                    gap: '4px',
                    borderRadius: '4px',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                }}
            >
                <Button
                    size="small"
                    startIcon={<EditIcon />}
                    onClick={onEdit}
                    sx={{ color: 'black' }}
                >
                    Edit
                </Button>
                <Button
                    size="small"
                    startIcon={<DeleteIcon />}
                    onClick={onDelete}
                    sx={{ color: 'black' }}
                >
                    Delete
                </Button>
            </Box>
        </Card>
    );
};

export default ImagesComponent;

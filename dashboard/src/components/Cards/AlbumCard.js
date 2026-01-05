// src/components/Cards/AlbumCard.js
import React from 'react';
import { Box, Card, CardMedia, CardContent, Typography, IconButton } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

const AlbumCard = ({ album, onDelete }) => (
    <Card sx={{ width: 300, position: 'relative' }}>
        <CardMedia
            component="img"
            height="140"
            image={album.images[0]?.url || 'https://via.placeholder.com/300'}
            alt={album.clientName}
        />
        <Box sx={{ position: 'absolute', top: 8, right: 8, display: 'flex', gap: 1 }}>
            <IconButton color="primary" onClick={() => console.log('Edit album')}>
                <EditIcon />
            </IconButton>
            <IconButton color="secondary" onClick={onDelete}>
                <DeleteIcon />
            </IconButton>
        </Box>
        <CardContent>
            <Typography variant="h6">{album.clientName}</Typography>
        </CardContent>
    </Card>
);

export default AlbumCard;

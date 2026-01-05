import React from 'react';
import { Card, CardMedia, CardContent, Typography, Box, IconButton } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

const BlogComponent = ({ imageUrl, title, date, description, onEdit, onDelete }) => {
    return (
        <Card sx={{ maxWidth: 345, margin: 2, position: 'relative' }}>
            <CardMedia
                component="img"
                height="140"
                image={imageUrl}
                alt="blog image"
            />
            <CardContent>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                    <Typography variant="h6" sx={{ color: '#0076F8' }}>
                        {title}
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#0076F8' }}>
                        {date}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        {description}
                    </Typography>
                </Box>
                <Box
                    sx={{
                        position: 'absolute',
                        top: 2,
                        right: 2,
                        backgroundColor: 'white',
                        padding: '4px',
                        display: 'flex',
                        gap: '4px',
                        borderRadius: '4px',
                        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                    }}      >
                    <IconButton onClick={onEdit} size="small" color="primary">
                        <EditIcon fontSize="small" />
                    </IconButton>
                    <IconButton onClick={onDelete} size="small" color="error">
                        <DeleteIcon fontSize="small" />
                    </IconButton>
                </Box>
            </CardContent>

        </Card>
    );
};

export default BlogComponent;

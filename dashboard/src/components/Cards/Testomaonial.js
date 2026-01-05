import React from 'react';
import { Card, CardContent, Typography, Avatar, Box, IconButton } from '@mui/material';
import { styled } from '@mui/material/styles';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

const StyledAvatar = styled(Avatar)(({ theme }) => ({
    width: theme.spacing(10),
    height: theme.spacing(10),
    border: `3px solid #0076F8`,
}));

const TestimonialComponent = ({ avatarUrl, fullName, location, testimonial, onEdit, onDelete }) => {
    return (
        <Card sx={{ maxWidth: 345, margin: 2, position: 'relative' }}>
            <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <StyledAvatar src={avatarUrl} alt={fullName} />
                    <Box>
                        <Typography variant="h6" sx={{ color: 'black' }}>
                            {fullName}
                        </Typography>
                        <Typography variant="body2" sx={{ color: '#0076F8' }}>
                            {location}
                        </Typography>
                    </Box>
                    <Box sx={{ position: 'absolute', top: 0, right: 0 }}>
                        <IconButton onClick={onEdit} size="small" color="primary">
                            <EditIcon fontSize="small" />
                        </IconButton>
                        <IconButton onClick={onDelete} size="small" color="error">
                            <DeleteIcon fontSize="small" />
                        </IconButton>
                    </Box>
                </Box>
                <Box sx={{ marginTop: 2 }}>
                    <Typography variant="body2" color="text.secondary">
                        {testimonial}
                    </Typography>
                </Box>
            </CardContent>
        </Card>
    );
};

export default TestimonialComponent;

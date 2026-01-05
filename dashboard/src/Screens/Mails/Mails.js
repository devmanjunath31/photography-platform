// src/components/GetMails.js
import React, { useEffect } from 'react';
import { Box, Typography, Paper, CircularProgress } from '@mui/material';
import MailOutlineIcon from '@mui/icons-material/MailOutline';
import { useSelector, useDispatch } from 'react-redux';
import { fetchMails } from 'src/store/slices/mailSlice';

const GetMails = () => {
    const dispatch = useDispatch();
    const { mails, loading, error } = useSelector((state) => state.mails);

    useEffect(() => {
        dispatch(fetchMails()); // Dispatch the thunk when the component mounts
    }, [dispatch]);

    if (loading) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
                <CircularProgress />
            </Box>
        );
    }

    if (error) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
                <Typography variant="h6" color="error">
                    Error fetching mails: {error}
                </Typography>
            </Box>
        );
    }

    return (
        <Box sx={{ padding: 3 }}>
            <Typography variant="h4" gutterBottom>
                Mails
            </Typography>
            {mails.map((mail, index) => (
                <Paper key={mail._id} sx={{ padding: 2, marginBottom: 2 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', marginBottom: 1 }}>
                        <MailOutlineIcon sx={{ color: 'red', marginRight: 1 }} />
                        <Typography variant="h6">{mail.fullName}</Typography>
                        <Typography variant="h1" color="textSecondary" sx={{ marginLeft: 'auto' }}>
                            {index + 1}
                        </Typography>
                    </Box>
                    <Typography variant="subtitle1" color="textSecondary">
                        {mail.email}
                    </Typography>
                    <Typography variant="subtitle2" color="textSecondary">
                        {mail.subject}
                    </Typography>
                    <Typography variant="body1" sx={{ marginTop: 1 }}>
                        {mail.message}
                    </Typography>
                </Paper>
            ))}
        </Box>
    );
};

export default GetMails;
import React, { useState } from 'react';
import { Box, Typography, Button, Stack } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import CustomTextField from '../../../components/forms/theme-elements/CustomTextField';
import { loginUser } from 'src/store/slices/authSlice';

const AuthLogin = ({ title, subtitle, subtext }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { error, loading } = useSelector((state) => state.auth);

  const handleLogin = async () => {
    const response = await dispatch(loginUser({ username, password }));
    // Check if the login was successful
    if (response.meta.requestStatus === 'fulfilled') {
      navigate('/images');
    }
  };

  return (
    <Box sx={{ maxWidth: '400px', mx: 'auto', p: 3 }}>
      {title && (
        <Typography variant="h4" fontWeight="700" textAlign="center" mb={3}>
          {title}
        </Typography>
      )}

      {subtext && (
        <Typography variant="subtitle1" textAlign="center" color="textSecondary" mb={3}>
          {subtext}
        </Typography>
      )}

      <Stack spacing={3}>
        <Box>
          <Typography variant="subtitle1" fontWeight={600} component="label" htmlFor="username" mb={1}>
            Username
          </Typography>
          <CustomTextField
            id="username"
            variant="outlined"
            fullWidth
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            sx={{ bgcolor: 'background.default' }}
          />
        </Box>
        <Box>
          <Typography variant="subtitle1" fontWeight={600} component="label" htmlFor="password" mb={1}>
            Password
          </Typography>
          <CustomTextField
            id="password"
            type="password"
            variant="outlined"
            fullWidth
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            sx={{ bgcolor: 'background.default' }}
          />
        </Box>
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Typography
            component={Link}
            to="/"
            variant="body2"
            fontWeight="500"
            sx={{
              textDecoration: 'none',
              color: 'primary.main',
              '&:hover': {
                textDecoration: 'underline',
              },
            }}
          >
            Forgot Password?
          </Typography>
        </Stack>
        {error && (
          <Typography color="error" textAlign="center">
            {error}
          </Typography>
        )}
        <Box>
          <Button
            variant="contained"
            size="large"
            fullWidth
            onClick={handleLogin}
            disabled={loading}
            sx={{
              background: 'linear-gradient(45deg, #3514ee 30%, #6b76df 90%)',
              borderRadius: '10px',
              boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)',
              textTransform: 'none',
              fontWeight: 'bold',
              fontSize: '16px',
              padding: '12px 24px',
              transition: 'background 0.3s ease, transform 0.3s ease',
              '&:hover': {
                background: 'linear-gradient(45deg, #6b76df 30%, #3514ee 90%)',
                transform: 'scale(1.05)',
              },
              '&:active': {
                transform: 'scale(0.95)',
              },
            }}
          >
            {loading ? 'Signing In...' : 'Sign In'}
          </Button>
        </Box>
      </Stack>
      {subtitle && (
        <Typography variant="subtitle2" textAlign="center" color="textSecondary" mt={3}>
          {subtitle}
        </Typography>
      )}
    </Box>
  );
};

export default AuthLogin;
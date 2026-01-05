import React from 'react';
import { Grid, Box, Card, Typography } from '@mui/material';
import PageContainer from 'src/components/container/PageContainer';
import AuthLogin from './auth/AuthLogin';
import loginImage from 'src/assets/images/logos/logo234.png';
import backgroundImage from 'src/assets/images/backgrounds/backgroundnew.jpeg';

const Login2 = () => {
  return (
    <PageContainer title="Login" description="This is the login page">
      <Box
        sx={{
          position: 'relative',
          height: '100vh',
          width: '100%',
          overflow: 'hidden',
          backgroundImage: `url(${backgroundImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <Grid container spacing={0} sx={{ height: '100%', justifyContent: 'center', alignItems: 'center', zIndex: 1}}>
          <Grid item xs={12} md={8} lg={6}>
            <Card elevation={12} sx={{ p: 4, borderRadius: '20px', border: 'none', position: 'relative', overflow: 'hidden' }}>
              <Box
                sx={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  background: 'radial-gradient(circle, rgba(255, 255, 255, 0.8) 0%, rgba(255,255,255,0) 70%)',
                  zIndex: -1,
                }}
              />
              <Grid container spacing={2}>
                <Grid
                  item
                  xs={12}
                  md={6}
                  display="flex"
                  flexDirection="column"
                  justifyContent="center"
                  alignItems="center"
                >
                  <AuthLogin/>
                </Grid>
                <Grid
                  item
                  xs={12}
                  md={6}
                  display="flex"
                  justifyContent="center"
                  alignItems="center"
                >
                  <Box
                    component="img"
                    src={loginImage}
                    alt="Login Image"
                    sx={{ width: '100%', height: 'auto', maxHeight: '400px', objectFit: 'contain', borderRadius: '10px' }}
                  />
                </Grid>
              </Grid>
            </Card>
          </Grid>
        </Grid>
      </Box>
    </PageContainer>
  );
};

export default Login2;

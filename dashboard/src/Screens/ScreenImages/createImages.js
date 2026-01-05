import React, { useState } from 'react';
import { Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, IconButton, Typography } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import PhotoCamera from '@mui/icons-material/PhotoCamera';
import { useDispatch } from 'react-redux';
import { addImage, fetchImages } from 'src/store/slices/imagesSlice';


const CreateImages = () => {
  const dispatch = useDispatch(); // Hook to dispatch actions
  const [open, setOpen] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState('');

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedFile(null);
    setPreview('');
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedFile(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleUpload = async () => {
    if (selectedFile) {
      const formData = new FormData();
      formData.append('images', selectedFile);

      try {
        // Dispatch the addImage action
        const resultAction = await dispatch(addImage(formData));

        // Check if the upload was successful
        if (addImage.fulfilled.match(resultAction)) {
          console.log('Image uploaded successfully:', resultAction.payload);
          dispatch(fetchImages());
        } else {
          console.error('Failed to upload image:', resultAction.error);
        }
      } catch (error) {
        console.error('Error uploading file:', error);
      }

      handleClose();
    }
  };

  return (
    <Box>
      <IconButton color="primary" onClick={handleClickOpen}>
        <AddIcon />
      </IconButton>
      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>Add your images</DialogTitle>
        <DialogContent>
          <Button
            variant="contained"
            component="label"
            startIcon={<PhotoCamera />}
            sx={{ marginTop: 2 }}
          >
            Upload Image
            <input
              type="file"
              hidden
              accept="image/*"
              onChange={handleFileChange}
            />
          </Button>
          {selectedFile && (
            <Box sx={{ marginTop: 2 }}>
              <Typography>Selected file: {selectedFile.name}</Typography>
              <Box
                component="img"
                sx={{
                  marginTop: 2,
                  width: '100%',
                  maxHeight: 400,
                  objectFit: 'contain',
                }}
                src={preview}
                alt="Preview"
              />
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose} color="secondary">
            Cancel
          </Button>
          <Button onClick={handleUpload} color="primary" disabled={!selectedFile}>
            Upload
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default CreateImages;
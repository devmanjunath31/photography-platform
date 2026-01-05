import React, { useState, useEffect } from 'react';
import { Box, Button, Dialog, DialogActions, DialogContent, DialogTitle, IconButton, TextField, Typography } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import PhotoCamera from '@mui/icons-material/PhotoCamera';
import axios from 'axios';

const CreateBlogs = ({ selectedBlog, onClose, onUpdate }) => {
  const [open, setOpen] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    if (selectedBlog) {
      setOpen(true);
      setTitle(selectedBlog.title);
      setDescription(selectedBlog.description);
      setPreview(selectedBlog.imageUrl);
    } else {
      handleClose();
    }
  }, [selectedBlog]);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setSelectedFile(null);
    setPreview('');
    setTitle('');
    setDescription('');
    if (onClose) onClose();
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedFile(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleUpload = async () => {
    if (selectedFile && title && description) {
      const formData = new FormData();
      formData.append('title', title);
      formData.append('description', description);
      formData.append('images', selectedFile);

      try {
        const response = await axios.post('http://localhost:5000/api/v1/add-cards', formData, {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        });
        console.log('Upload response:', response.data);
        // Handle the response as needed
      } catch (error) {
        console.error('Error uploading blog:', error);
      }

      handleClose();
    }
  };

  const handleUpdate = async () => {
    if (title && description) {
      const updatedData = {
        title,
        description,
      };

      if (selectedFile) {
        const formData = new FormData();
        formData.append('title', title);
        formData.append('description', description);
        formData.append('images', selectedFile);

        try {
          const response = await axios.put(`http://localhost:5000/api/v1/update-cards?cardId=${selectedBlog.id}`, formData, {
            headers: {
              'Content-Type': 'multipart/form-data',
            },
          });
          console.log('Update response:', response.data);
          onUpdate({
            ...selectedBlog,
            title,
            description,
            imageUrl: URL.createObjectURL(selectedFile),
          });
        } catch (error) {
          console.error('Error updating blog:', error);
        }
      } else {
        try {
          const response = await axios.put(`http://localhost:5000/api/v1/update-cards?cardId=${selectedBlog.id}`, updatedData);
          console.log('Update response:', response.data);
          onUpdate({
            ...selectedBlog,
            title,
            description,
          });
        } catch (error) {
          console.error('Error updating blog:', error);
        }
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
        <DialogTitle>{selectedBlog ? 'Edit your Blog' : 'Add your Blog'}</DialogTitle>
        <DialogContent>
          <TextField
            label="Title"
            fullWidth
            margin="normal"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <TextField
            label="Description"
            fullWidth
            margin="normal"
            multiline
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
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
          {preview && (
            <Box sx={{ marginTop: 2 }}>
              <Typography>Selected file: {selectedFile?.name || 'Current Image'}</Typography>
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
          <Button onClick={selectedBlog ? handleUpdate : handleUpload} color="primary" disabled={!title || !description}>
            {selectedBlog ? 'Update' : 'Upload'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default CreateBlogs;
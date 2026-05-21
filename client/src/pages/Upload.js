import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Paper,
  Button,
  Box,
  Typography,
  Alert,
  LinearProgress,
  AppBar,
  Toolbar,
  Chip,
} from '@mui/material';
import {
  CloudUpload,
  ArrowBack,
  InsertDriveFile,
} from '@mui/icons-material';
import axios from 'axios';

function Upload() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const navigate = useNavigate();

  const handleFileChange = e => {
    const selectedFile = e.target.files[0];

    if (!selectedFile) return;

    const validTypes = [
      'application/pdf',
      'image/jpeg',
      'image/png',
      'image/webp',
    ];

    if (!validTypes.includes(selectedFile.type)) {
      setError('Upload PDF, JPG, PNG or WebP files only');
      return;
    }

    if (selectedFile.size > 10 * 1024 * 1024) {
      setError('File size must be under 10MB');
      return;
    }

    setFile(selectedFile);
    setError('');
  };

  const handleUpload = async e => {
    e.preventDefault();

    if (!file) {
      setError('Please select a file');
      return;
    }

    setLoading(true);
    setError('');
    setSuccess('');

    const formData = new FormData();
    formData.append('file', file);

    try {
      const token = localStorage.getItem('token');

      await axios.post(
        `${process.env.REACT_APP_API_URL}/itinerary/upload`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'multipart/form-data',
          },
        }
      );

      setSuccess('Itinerary generated successfully!');

      setTimeout(() => {
        navigate('/dashboard');
      }, 1500);

    } catch (err) {
      setError(err.response?.data?.message || 'Upload failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background:
          'linear-gradient(to right, #f8fafc, #eef2ff)',
      }}
    >
      {/* Navbar */}
      <AppBar
        position="static"
        elevation={0}
        sx={{
          background: '#fff',
          color: '#111',
          borderBottom: '1px solid #eee',
        }}
      >
        <Toolbar>
          <Button
            startIcon={<ArrowBack />}
            onClick={() => navigate('/dashboard')}
            sx={{
              color: '#333',
              textTransform: 'none',
              fontWeight: 600,
            }}
          >
            Dashboard
          </Button>

          <Typography
            variant="h6"
            sx={{
              flexGrow: 1,
              textAlign: 'center',
              fontWeight: 700,
            }}
          >
            AI Travel Planner
          </Typography>
        </Toolbar>
      </AppBar>

      {/* Upload Card */}
      <Container maxWidth="sm">
        <Paper
          elevation={0}
          sx={{
            mt: 8,
            p: 4,
            borderRadius: 4,
            border: '1px solid #e5e7eb',
            backdropFilter: 'blur(10px)',
            backgroundColor: '#ffffffdd',
          }}
        >
          <Typography
            variant="h5"
            fontWeight="bold"
            align="center"
            gutterBottom
          >
            Upload Travel Document
          </Typography>

          <Typography
            variant="body2"
            align="center"
            color="text.secondary"
            sx={{ mb: 4 }}
          >
            Upload flight tickets, hotel bookings or travel documents
          </Typography>

          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          {success && (
            <Alert severity="success" sx={{ mb: 2 }}>
              {success}
            </Alert>
          )}

          <form onSubmit={handleUpload}>
            {/* Upload Box */}
            <Box
              component="label"
              sx={{
                border: '2px dashed #6366f1',
                borderRadius: 4,
                p: 5,
                textAlign: 'center',
                cursor: 'pointer',
                transition: '0.3s',
                display: 'block',
                backgroundColor: '#f9fafb',

                '&:hover': {
                  backgroundColor: '#eef2ff',
                  transform: 'translateY(-2px)',
                },
              }}
            >
              <CloudUpload
                sx={{
                  fontSize: 60,
                  color: '#6366f1',
                  mb: 2,
                }}
              />

              <Typography
                variant="h6"
                fontWeight={600}
                sx={{ mb: 1 }}
              >
                Drag & Drop Files
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
              >
                or click to browse files
              </Typography>

              <Box sx={{ mt: 2 }}>
                <Chip
                  label="PDF"
                  size="small"
                  sx={{ mr: 1 }}
                />
                <Chip
                  label="JPG"
                  size="small"
                  sx={{ mr: 1 }}
                />
                <Chip
                  label="PNG"
                  size="small"
                  sx={{ mr: 1 }}
                />
                <Chip
                  label="WEBP"
                  size="small"
                />
              </Box>

              <input
                hidden
                type="file"
                accept=".pdf,.jpg,.jpeg,.png,.webp"
                onChange={handleFileChange}
              />
            </Box>

            {/* Selected File */}
            {file && (
              <Paper
                variant="outlined"
                sx={{
                  mt: 3,
                  p: 2,
                  borderRadius: 3,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 2,
                }}
              >
                <InsertDriveFile color="primary" />

                <Box>
                  <Typography fontWeight={600}>
                    {file.name}
                  </Typography>

                  <Typography
                    variant="caption"
                    color="text.secondary"
                  >
                    {(file.size / 1024 / 1024).toFixed(2)} MB
                  </Typography>
                </Box>
              </Paper>
            )}

            {/* Loader */}
            {loading && (
              <LinearProgress
                sx={{
                  mt: 3,
                  borderRadius: 2,
                  height: 6,
                }}
              />
            )}

            {/* Submit */}
            <Button
              fullWidth
              variant="contained"
              type="submit"
              disabled={loading || !file}
              sx={{
                mt: 4,
                py: 1.5,
                borderRadius: 3,
                textTransform: 'none',
                fontSize: '1rem',
                fontWeight: 600,
                background:
                  'linear-gradient(to right, #6366f1, #8b5cf6)',

                '&:hover': {
                  opacity: 0.9,
                },
              }}
            >
              {loading
                ? 'Generating Itinerary...'
                : 'Generate AI Itinerary'}
            </Button>
          </form>
        </Paper>
      </Container>
    </Box>
  );
}

export default Upload;
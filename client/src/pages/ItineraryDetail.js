import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Container,
  Paper,
  Button,
  Box,
  Typography,
  AppBar,
  Toolbar,
  CircularProgress,
  Card,
  CardContent,
  Divider,
  Chip,
  Stack,
} from '@mui/material';

import {
  ArrowBack,
  Share,
  CalendarToday,
  Description,
} from '@mui/icons-material';

import axios from 'axios';

function ItineraryDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [itinerary, setItinerary] = useState(null);
  const [loading, setLoading] = useState(true);

  // FIXED WITH useCallback
  const fetchItinerary = useCallback(async () => {
    try {
      const token = localStorage.getItem('token');

      const res = await axios.get(
        `${process.env.REACT_APP_API_URL}/itinerary/my`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const found = res.data.find(item => item._id === id);

      setItinerary(found);

    } catch (err) {
      console.error('Error fetching itinerary:', err);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchItinerary();
  }, [fetchItinerary]);

  const handleShare = async () => {
    if (!itinerary?.shareId) return;

    const shareUrl = `${window.location.origin}/share/${itinerary.shareId}`;

    try {
      await navigator.clipboard.writeText(shareUrl);

      alert('Share link copied to clipboard!');
    } catch (err) {
      console.error(err);
      alert('Failed to copy link');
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
      {/* NAVBAR */}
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
            Itinerary Details
          </Typography>

          <Button
            startIcon={<Share />}
            onClick={handleShare}
            sx={{
              textTransform: 'none',
              fontWeight: 600,
            }}
          >
            Share
          </Button>
        </Toolbar>
      </AppBar>

      {/* MAIN CONTENT */}
      <Container maxWidth="md" sx={{ py: 5 }}>
        {loading ? (
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'center',
              mt: 10,
            }}
          >
            <CircularProgress />
          </Box>
        ) : itinerary ? (
          <Card
            elevation={0}
            sx={{
              borderRadius: 5,
              border: '1px solid #e5e7eb',
              overflow: 'hidden',
              backgroundColor: '#ffffffdd',
              backdropFilter: 'blur(10px)',
            }}
          >
            <CardContent sx={{ p: 4 }}>
              {/* HEADER */}
              <Typography
                variant="h4"
                fontWeight="bold"
                gutterBottom
              >
                {itinerary.title}
              </Typography>

              <Stack
                direction="row"
                spacing={1}
                alignItems="center"
                sx={{ mb: 3 }}
              >
                <CalendarToday
                  sx={{ fontSize: 18, color: '#666' }}
                />

                <Typography
                  variant="body2"
                  color="text.secondary"
                >
                  Created on{' '}
                  {new Date(
                    itinerary.createdAt
                  ).toLocaleDateString()}
                </Typography>
              </Stack>

              <Divider sx={{ mb: 4 }} />

              {/* ITINERARY SECTION */}
              <Typography
                variant="h6"
                fontWeight={700}
                gutterBottom
              >
                AI Generated Itinerary
              </Typography>

              <Paper
                elevation={0}
                sx={{
                  p: 3,
                  borderRadius: 3,
                  backgroundColor: '#f8fafc',
                  border: '1px solid #e5e7eb',
                  whiteSpace: 'pre-wrap',
                  lineHeight: 1.8,
                }}
              >
                <Typography variant="body1">
                  {itinerary.itinerary}
                </Typography>
              </Paper>

              {/* DOCUMENTS */}
              {itinerary.bookings &&
                itinerary.bookings.length > 0 && (
                  <>
                    <Divider sx={{ my: 4 }} />

                    <Typography
                      variant="h6"
                      fontWeight={700}
                      gutterBottom
                    >
                      Uploaded Documents
                    </Typography>

                    <Box sx={{ mt: 2 }}>
                      {itinerary.bookings.map(
                        (booking, index) => (
                          <Paper
                            key={index}
                            elevation={0}
                            sx={{
                              p: 2,
                              mb: 2,
                              borderRadius: 3,
                              border:
                                '1px solid #e5e7eb',
                              backgroundColor:
                                '#fafafa',
                            }}
                          >
                            <Stack
                              direction="row"
                              spacing={2}
                              alignItems="center"
                              sx={{ mb: 1 }}
                            >
                              <Description
                                color="primary"
                              />

                              <Chip
                                label={`Document ${
                                  index + 1
                                }`}
                                size="small"
                                color="primary"
                              />
                            </Stack>

                            <Typography
                              variant="body2"
                              color="text.secondary"
                            >
                              {booking.text
                                ? booking.text.substring(
                                    0,
                                    250
                                  ) + '...'
                                : 'Image document'}
                            </Typography>
                          </Paper>
                        )
                      )}
                    </Box>
                  </>
                )}

              {/* ACTION BUTTONS */}
              <Box
                sx={{
                  mt: 4,
                  display: 'flex',
                  gap: 2,
                  flexWrap: 'wrap',
                }}
              >
                <Button
                  variant="contained"
                  startIcon={<Share />}
                  onClick={handleShare}
                  sx={{
                    borderRadius: 3,
                    px: 3,
                    py: 1.2,
                    textTransform: 'none',
                    fontWeight: 600,
                    background:
                      'linear-gradient(to right, #6366f1, #8b5cf6)',

                    '&:hover': {
                      opacity: 0.9,
                    },
                  }}
                >
                  Share Itinerary
                </Button>

                <Button
                  variant="outlined"
                  onClick={() =>
                    navigate('/dashboard')
                  }
                  sx={{
                    borderRadius: 3,
                    px: 3,
                    py: 1.2,
                    textTransform: 'none',
                    fontWeight: 600,
                  }}
                >
                  Back to Dashboard
                </Button>
              </Box>
            </CardContent>
          </Card>
        ) : (
          <Paper
            sx={{
              p: 5,
              textAlign: 'center',
              borderRadius: 4,
            }}
          >
            <Typography
              variant="h5"
              color="error"
              gutterBottom
            >
              Itinerary Not Found
            </Typography>

            <Button
              variant="contained"
              onClick={() => navigate('/dashboard')}
              sx={{
                mt: 2,
                borderRadius: 3,
                textTransform: 'none',
              }}
            >
              Go Back
            </Button>
          </Paper>
        )}
      </Container>
    </Box>
  );
}

export default ItineraryDetail;
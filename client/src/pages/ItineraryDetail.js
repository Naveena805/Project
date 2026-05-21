import React, { useState, useEffect } from 'react';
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
} from '@mui/material';
import { ArrowBack, Share } from '@mui/icons-material';
import axios from 'axios';

function ItineraryDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [itinerary, setItinerary] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchItinerary();
  }, [id]);

  const fetchItinerary = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get(
        `${process.env.REACT_APP_API_URL}/itinerary/my`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      const found = res.data.find(item => item._id === id);
      setItinerary(found);
    } catch (err) {
      console.error('Error fetching itinerary:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleShare = () => {
    const shareUrl = `${window.location.origin}/share/${itinerary.shareId}`;
    navigator.clipboard.writeText(shareUrl);
    alert('Share link copied to clipboard!');
  };

  return (
    <Box>
      <AppBar position="static">
        <Toolbar>
          <Button
            color="inherit"
            startIcon={<ArrowBack />}
            onClick={() => navigate('/dashboard')}
            sx={{ mr: 2 }}
          >
            Back
          </Button>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Itinerary Details
          </Typography>
          <Button color="inherit" startIcon={<Share />} onClick={handleShare}>
            Share
          </Button>
        </Toolbar>
      </AppBar>

      <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
            <CircularProgress />
          </Box>
        ) : itinerary ? (
          <Card elevation={3}>
            <CardContent sx={{ p: 4 }}>
              <Typography variant="h4" gutterBottom>
                {itinerary.title}
              </Typography>
              <Typography variant="body2" color="textSecondary" sx={{ mb: 3 }}>
                Created: {new Date(itinerary.createdAt).toLocaleDateString()}
              </Typography>

              <Divider sx={{ my: 2 }} />

              <Typography variant="h6" gutterBottom sx={{ mt: 3 }}>
                Your Itinerary:
              </Typography>
              <Paper
                sx={{
                  p: 2,
                  backgroundColor: '#f5f5f5',
                  whiteSpace: 'pre-wrap',
                }}
              >
                <Typography variant="body2">{itinerary.itinerary}</Typography>
              </Paper>

              {itinerary.bookings && itinerary.bookings.length > 0 && (
                <>
                  <Divider sx={{ my: 3 }} />
                  <Typography variant="h6" gutterBottom>
                    Uploaded Documents:
                  </Typography>
                  {itinerary.bookings.map((booking, index) => (
                    <Paper
                      key={index}
                      sx={{ p: 2, mb: 2, backgroundColor: '#f9f9f9' }}
                    >
                      <Typography variant="body2">
                        {booking.text
                          ? booking.text.substring(0, 200)
                          : 'Image document'}
                      </Typography>
                    </Paper>
                  ))}
                </>
              )}

              <Box sx={{ mt: 3, display: 'flex', gap: 2 }}>
                <Button
                  variant="contained"
                  color="primary"
                  onClick={handleShare}
                  startIcon={<Share />}
                >
                  Share Itinerary
                </Button>
              </Box>
            </CardContent>
          </Card>
        ) : (
          <Typography variant="h6" color="error">
            Itinerary not found
          </Typography>
        )}
      </Container>
    </Box>
  );
}

export default ItineraryDetail;

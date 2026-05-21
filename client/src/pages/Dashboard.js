import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Paper,
  Button,
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  AppBar,
  Toolbar,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
} from '@mui/material';
import { CloudUpload, Logout, Share } from '@mui/icons-material';
import axios from 'axios';

function Dashboard() {
  const [itineraries, setItineraries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedItinerary, setSelectedItinerary] = useState(null);
  const [openShareDialog, setOpenShareDialog] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchItineraries();
  }, []);

  const fetchItineraries = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get(
        `${process.env.REACT_APP_API_URL}/itinerary/my`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setItineraries(res.data);
    } catch (err) {
      console.error('Error fetching itineraries:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const handleShare = itinerary => {
    setSelectedItinerary(itinerary);
    setOpenShareDialog(true);
  };

  const copyShareLink = () => {
    const shareUrl = `${window.location.origin}/share/${selectedItinerary.shareId}`;
    navigator.clipboard.writeText(shareUrl);
    alert('Share link copied to clipboard!');
  };

  return (
    <Box>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Travel Itinerary Generator
          </Typography>
          <Button
            color="inherit"
            startIcon={<CloudUpload />}
            onClick={() => navigate('/upload')}
            sx={{ mr: 2 }}
          >
            Upload
          </Button>
          <Button color="inherit" startIcon={<Logout />} onClick={handleLogout}>
            Logout
          </Button>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Typography variant="h5" gutterBottom>
          Your Itineraries
        </Typography>

        {loading ? (
          <Typography>Loading...</Typography>
        ) : itineraries.length === 0 ? (
          <Paper sx={{ p: 4, textAlign: 'center' }}>
            <Typography variant="h6" color="textSecondary">
              No itineraries yet. Upload a travel document to get started!
            </Typography>
            <Button
              variant="contained"
              color="primary"
              onClick={() => navigate('/upload')}
              sx={{ mt: 2 }}
              startIcon={<CloudUpload />}
            >
              Upload First Document
            </Button>
          </Paper>
        ) : (
          <Grid container spacing={3}>
            {itineraries.map(itinerary => (
              <Grid item xs={12} sm={6} md={4} key={itinerary._id}>
                <Card
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                  }}
                >
                  <CardContent sx={{ flexGrow: 1 }}>
                    <Typography variant="h6" gutterBottom>
                      {itinerary.title}
                    </Typography>
                    <Typography color="textSecondary">
                      {new Date(itinerary.createdAt).toLocaleDateString()}
                    </Typography>
                    <Typography variant="body2" sx={{ mt: 2, mb: 2 }}>
                      {itinerary.itinerary?.substring(0, 100)}...
                    </Typography>
                  </CardContent>
                  <Box sx={{ p: 2, display: 'flex', gap: 1 }}>
                    <Button
                      size="small"
                      variant="outlined"
                      onClick={() => navigate(`/itinerary/${itinerary._id}`)}
                    >
                      View
                    </Button>
                    <Button
                      size="small"
                      variant="outlined"
                      startIcon={<Share />}
                      onClick={() => handleShare(itinerary)}
                    >
                      Share
                    </Button>
                  </Box>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}
      </Container>

      <Dialog open={openShareDialog} onClose={() => setOpenShareDialog(false)}>
        <DialogTitle>Share Itinerary</DialogTitle>
        <DialogContent>
          <DialogContentText sx={{ mb: 2 }}>
            Share this itinerary with others using the link below:
          </DialogContentText>
          <Paper
            sx={{
              p: 2,
              backgroundColor: '#f5f5f5',
              wordBreak: 'break-all',
              mb: 2,
            }}
          >
            <Typography variant="body2">
              {`${window.location.origin}/share/${selectedItinerary?.shareId}`}
            </Typography>
          </Paper>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenShareDialog(false)}>Close</Button>
          <Button variant="contained" color="primary" onClick={copyShareLink}>
            Copy Link
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

export default Dashboard;

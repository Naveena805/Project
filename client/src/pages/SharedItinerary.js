import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Container,
  Paper,
  Box,
  Typography,
  AppBar,
  Toolbar,
  Button,
  CircularProgress,
  Card,
  CardContent,
  Divider,
} from '@mui/material';
import { ArrowBack } from '@mui/icons-material';
import axios from 'axios';

function SharedItinerary() {
  const { shareId } = useParams();
  const navigate = useNavigate();
  const [itinerary, setItinerary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchSharedItinerary();
  }, [shareId]);

  const fetchSharedItinerary = async () => {
    try {
      const res = await axios.get(
        `${process.env.REACT_APP_API_URL}/itinerary/share/${shareId}`
      );
      setItinerary(res.data);
    } catch (err) {
      setError('Itinerary not found or access denied');
      console.error('Error fetching shared itinerary:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box>
      <AppBar position="static">
        <Toolbar>
          <Button
            color="inherit"
            startIcon={<ArrowBack />}
            onClick={() => navigate('/')}
            sx={{ mr: 2 }}
          >
            Back
          </Button>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Shared Itinerary
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
            <CircularProgress />
          </Box>
        ) : error ? (
          <Paper sx={{ p: 4, textAlign: 'center' }}>
            <Typography variant="h6" color="error">
              {error}
            </Typography>
          </Paper>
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
                Travel Itinerary:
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
            </CardContent>
          </Card>
        ) : null}
      </Container>
    </Box>
  );
}

export default SharedItinerary;

import React, { useState, useEffect, useCallback } from 'react';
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
  Chip,
  Stack,
} from '@mui/material';

import {
  ArrowBack,
  CalendarToday,
  Public,
} from '@mui/icons-material';

import axios from 'axios';

function SharedItinerary() {
  const { shareId } = useParams();
  const navigate = useNavigate();

  const [itinerary, setItinerary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // FIXED useCallback
  const fetchSharedItinerary = useCallback(async () => {
    try {
      const res = await axios.get(
        `${process.env.REACT_APP_API_URL}/itinerary/share/${shareId}`
      );

      setItinerary(res.data);

    } catch (err) {
      setError('Itinerary not found or access denied');

      console.error(
        'Error fetching shared itinerary:',
        err
      );
    } finally {
      setLoading(false);
    }
  }, [shareId]);

  useEffect(() => {
    fetchSharedItinerary();
  }, [fetchSharedItinerary]);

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
            onClick={() => navigate('/')}
            sx={{
              color: '#333',
              textTransform: 'none',
              fontWeight: 600,
            }}
          >
            Home
          </Button>

          <Typography
            variant="h6"
            sx={{
              flexGrow: 1,
              textAlign: 'center',
              fontWeight: 700,
            }}
          >
            Shared Itinerary
          </Typography>

          <Chip
            icon={<Public />}
            label="Public"
            color="success"
            size="small"
          />
        </Toolbar>
      </AppBar>

      {/* MAIN CONTENT */}
      <Container maxWidth="md" sx={{ py: 5 }}>
        {/* LOADING */}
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
        ) : error ? (
          /* ERROR STATE */
          <Paper
            elevation={0}
            sx={{
              p: 5,
              textAlign: 'center',
              borderRadius: 4,
              border: '1px solid #e5e7eb',
            }}
          >
            <Typography
              variant="h5"
              color="error"
              gutterBottom
            >
              {error}
            </Typography>

            <Button
              variant="contained"
              onClick={() => navigate('/')}
              sx={{
                mt: 3,
                borderRadius: 3,
                textTransform: 'none',
                px: 4,
              }}
            >
              Go Home
            </Button>
          </Paper>
        ) : itinerary ? (
          /* ITINERARY CARD */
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
              {/* TITLE */}
              <Typography
                variant="h4"
                fontWeight="bold"
                gutterBottom
              >
                {itinerary.title}
              </Typography>

              {/* DATE */}
              <Stack
                direction="row"
                spacing={1}
                alignItems="center"
                sx={{ mb: 3 }}
              >
                <CalendarToday
                  sx={{
                    fontSize: 18,
                    color: '#666',
                  }}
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

              {/* ITINERARY CONTENT */}
              <Typography
                variant="h6"
                fontWeight={700}
                gutterBottom
              >
                Travel Itinerary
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

              {/* FOOTER */}
              <Box
                sx={{
                  mt: 4,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: 2,
                }}
              >
                <Chip
                  label="AI Generated"
                  color="primary"
                  variant="outlined"
                />

                <Button
                  variant="contained"
                  onClick={() => navigate('/')}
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
                  Create Your Own
                </Button>
              </Box>
            </CardContent>
          </Card>
        ) : null}
      </Container>
    </Box>
  );
}

export default SharedItinerary;
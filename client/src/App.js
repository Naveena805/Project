import React, { useState, useEffect } from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from 'react-router-dom';
import { CssBaseline, ThemeProvider, createTheme } from '@mui/material';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Upload from './pages/Upload';
import ItineraryDetail from './pages/ItineraryDetail';
import SharedItinerary from './pages/SharedItinerary';

const theme = createTheme({
  palette: {
    primary: {
      main: '#00695c', // warm teal
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#ff7043', // coral accent
    },
    background: {
      default: '#fbf9f7',
      paper: '#ffffff',
    },
    text: {
      primary: '#1f2d3d',
      secondary: '#6b6b6b',
    },
  },
  typography: {
    fontFamily: "Poppins, 'Helvetica Neue', Arial",
    h4: { fontWeight: 600 },
    h6: { fontWeight: 600 },
  },
  components: {
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 14,
          padding: 12,
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          textTransform: 'none',
        },
        containedPrimary: {
          boxShadow: '0 8px 20px rgba(1,87,155,0.08)',
        },
      },
    },
  },
});

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem('token'));

  useEffect(() => {
    if (localStorage.getItem('token')) {
      setIsLoggedIn(true);
    }
  }, []);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Routes>
          <Route
            path="/login"
            element={<Login setIsLoggedIn={setIsLoggedIn} />}
          />
          <Route path="/register" element={<Register />} />
          <Route
            path="/dashboard"
            element={isLoggedIn ? <Dashboard /> : <Navigate to="/login" />}
          />
          <Route
            path="/upload"
            element={isLoggedIn ? <Upload /> : <Navigate to="/login" />}
          />
          <Route
            path="/itinerary/:id"
            element={
              isLoggedIn ? <ItineraryDetail /> : <Navigate to="/login" />
            }
          />
          <Route path="/share/:shareId" element={<SharedItinerary />} />
          <Route
            path="/"
            element={<Navigate to={isLoggedIn ? '/dashboard' : '/login'} />}
          />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;

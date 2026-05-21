# Travel Itinerary Generator (MERN + AI)

A full-stack web app for uploading travel bookings and generating AI-powered itineraries.

## Features

- JWT authentication (login/register)
- Upload travel documents (PDF/images)
- AI-powered itinerary generation (mock for demo; ready for OpenAI/Gemini integration)
- MongoDB storage for itineraries
- View and share generated itineraries
- Responsive React UI
- Node.js/Express backend
- Bonus: AWS S3, drag-and-drop uploads

## Getting Started

### Prerequisites

- Node.js v16+
- npm or yarn
- MongoDB running locally (or MongoDB Atlas connection string)

### Setup

#### Backend

1. `cd server`
2. `npm install`
3. Create `.env` file with:
   - `MONGO_URI`: MongoDB connection string
   - `JWT_SECRET`: Your JWT secret
   - `PORT`: Server port (default 5000)
4. `npm start`

#### Frontend

1. `cd client`
2. `npm install`
3. Create `.env` file with `REACT_APP_API_URL=http://localhost:5000/api`
4. `npm start`

## Running the Project

- Backend: http://localhost:5000
- Frontend: http://localhost:3000

## AI Integration

Currently using **mock itinerary generation** for demo purposes.

To integrate real AI:

- **OpenAI API**: Add `OPENAI_API_KEY` to `.env` and uncomment the OpenAI integration in `server/routes/itinerary.js`
- **Google Gemini API**: Install `@google/generative-ai` and update the itinerary generation function
- **Alternative APIs**: Claude, HuggingFace, or other services can be integrated similarly

## Folder Structure

- `/client` - React frontend
- `/server` - Node.js/Express backend
- `/server/models` - MongoDB schemas
- `/server/routes` - API endpoints
- `/server/middleware` - Auth middleware

## License

MIT

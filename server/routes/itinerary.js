const express = require('express');
const multer = require('multer');
const pdfParse = require('pdf-parse');
const Itinerary = require('../models/Itinerary');
const auth = require('../middleware/auth');
const { v4: uuidv4 } = require('uuid');

const router = express.Router();
const upload = multer({ dest: 'uploads/' });

// Mock AI itinerary generator (replace with real OpenAI/Gemini API call as needed)
function generateMockItinerary(extractedText) {
  return `
# Travel Itinerary

## Trip Overview
- Duration: 5 days
- Destination: Destination City
- Travelers: 1-2 people

## Day 1 - Arrival
- Arrive at destination airport
- Check-in at hotel
- Evening: Explore local cuisine and neighborhoods

## Day 2 - Exploration
- Breakfast at local cafes
- Visit main attractions and landmarks
- Lunch at recommended restaurants
- Afternoon activities

## Day 3 - Adventure
- Day trip or water activities
- Picnic lunch
- Evening entertainment

## Day 4 - Culture & Relaxation
- Museum or cultural site visit
- Spa or wellness activities
- Fine dining experience

## Day 5 - Departure
- Morning shopping at local markets
- Airport transfer
- Departure

## Recommendations
- Best time to visit: Check seasonal guides
- Budget: Estimate daily expenses
- Transport: Use public transit or organized tours
- Dining: Try local specialties

Generated based on your travel documents.
  `.trim();
}

// Upload travel document and generate itinerary
router.post('/upload', auth, upload.single('file'), async (req, res) => {
  try {
    let extracted = {};
    if (req.file.mimetype === 'application/pdf') {
      const dataBuffer = require('fs').readFileSync(req.file.path);
      const pdfData = await pdfParse(dataBuffer);
      extracted = { text: pdfData.text };
    } else {
      extracted = { imagePath: req.file.path };
    }
    // Generate AI itinerary using mock function
    // To use real OpenAI: const itinerary = await callOpenAI(extracted.text);
    // To use Gemini: const itinerary = await callGemini(extracted.text);
    const itinerary = generateMockItinerary(extracted.text || 'Travel booking');
    const shareId = uuidv4();
    const saved = await Itinerary.create({
      user: req.user.id,
      title: 'AI Itinerary',
      bookings: [extracted],
      itinerary,
      shareId,
    });
    res.json(saved);
  } catch (err) {
    res
      .status(500)
      .json({ message: 'Failed to process document', error: err.message });
  }
});

// Get user itineraries
router.get('/my', auth, async (req, res) => {
  const itineraries = await Itinerary.find({ user: req.user.id }).sort({
    createdAt: -1,
  });
  res.json(itineraries);
});

// Get shared itinerary
router.get('/share/:shareId', async (req, res) => {
  const itinerary = await Itinerary.findOne({ shareId: req.params.shareId });
  if (!itinerary) return res.status(404).json({ message: 'Not found' });
  res.json(itinerary);
});

module.exports = router;

const express = require('express');
const router = express.Router();

const sampleDestinations = [
  { id: '1', title: 'Ha Long Bay Cruise', location: 'Quang Ninh', price: 299, category: 'nature' },
  { id: '2', title: 'Hoi An Lantern Festival', location: 'Quang Nam', price: 180, category: 'culture' },
  { id: '3', title: 'Golden Bridge & Ba Na Hills', location: 'Da Nang', price: 220, category: 'beach' }
];

// GET /api/destinations
router.get('/', (req, res) => {
  res.json({ success: true, data: sampleDestinations });
});

module.exports = router;

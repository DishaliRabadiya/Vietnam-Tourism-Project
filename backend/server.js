const express = require('express');
const cors = require('cors');
const destinationsRouter = require('./routes/destinations');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/destinations', destinationsRouter);

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Vietnam Tourism API Server is operational' });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

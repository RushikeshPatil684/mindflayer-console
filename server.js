const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files from public directory
app.use(express.static(path.join(__dirname, 'public')));

// Unlock route - checks for the secret key
app.get('/unlock', (req, res) => {
  const code = req.query.code;
  
  if (code === 'HNL1983') {
    res.status(200).send('FLAG{WASM_UPSIDE_DOWN_REVEALED}');
  } else {
    res.status(403).send('ACCESS DENIED');
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Hawkins NeuroLink Processor System running on port ${PORT}`);
});


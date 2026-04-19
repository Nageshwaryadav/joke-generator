const express = require('express');
const axios = require('axios');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Route to get a random joke
app.get('/api/joke', async (req, res) => {
  try {
    const response = await axios.get('https://v2.jokeapi.dev/joke/Any');
    
    let joke = {};
    if (response.data.type === 'single') {
      joke = {
        type: 'single',
        text: response.data.joke
      };
    } else {
      joke = {
        type: 'twopart',
        setup: response.data.setup,
        delivery: response.data.delivery
      };
    }
    
    res.json(joke);
  } catch (error) {
    console.error('Error fetching joke:', error.message);
    res.status(500).json({ error: 'Failed to fetch joke' });
  }
});

// Route to get joke by category
app.get('/api/joke/:category', async (req, res) => {
  try {
    const { category } = req.params;
    const validCategories = ['general', 'knock-knock', 'programming', 'Any'];
    
    if (!validCategories.includes(category)) {
      return res.status(400).json({ 
        error: 'Invalid category. Valid categories: general, knock-knock, programming, Any' 
      });
    }
    
    const response = await axios.get(`https://v2.jokeapi.dev/joke/${category}`);
    
    let joke = {};
    if (response.data.type === 'single') {
      joke = {
        type: 'single',
        text: response.data.joke
      };
    } else {
      joke = {
        type: 'twopart',
        setup: response.data.setup,
        delivery: response.data.delivery
      };
    }
    
    res.json(joke);
  } catch (error) {
    console.error('Error fetching joke:', error.message);
    res.status(500).json({ error: 'Failed to fetch joke' });
  }
});

app.listen(PORT, () => {
  console.log(`🎭 Joke Generator Server running on http://localhost:${PORT}`);
});
// const express = require('express');
// const axios = require('axios');
// const cors = require('cors');
// require('dotenv').config();

// const app = express();
// const PORT = process.env.PORT || 3000;

// // Middleware
// app.use(cors());
// app.use(express.json());
// app.use(express.static('public'));

// // Route to get a random joke
// app.get('/api/joke', async (req, res) => {
//   try {
//     const response = await axios.get('https://v2.jokeapi.dev/joke/Any');
    
//     let joke = {};
//     if (response.data.type === 'single') {
//       joke = {
//         type: 'single',
//         text: response.data.joke
//       };
//     } else {
//       joke = {
//         type: 'twopart',
//         setup: response.data.setup,
//         delivery: response.data.delivery
//       };
//     }
    
//     res.json(joke);
//   } catch (error) {
//     console.error('Error fetching joke:', error.message);
//     res.status(500).json({ error: 'Failed to fetch joke' });
//   }
// });

// // Route to get joke by category
// app.get('/api/joke/:category', async (req, res) => {
//   try {
//     const { category } = req.params;
//     const validCategories = ['general', 'knock-knock', 'programming', 'Any'];
    
//     if (!validCategories.includes(category)) {
//       return res.status(400).json({ 
//         error: 'Invalid category. Valid categories: general, knock-knock, programming, Any' 
//       });
//     }
    
//     const response = await axios.get(`https://v2.jokeapi.dev/joke/${category}`);
    
//     let joke = {};
//     if (response.data.type === 'single') {
//       joke = {
//         type: 'single',
//         text: response.data.joke
//       };
//     } else {
//       joke = {
//         type: 'twopart',
//         setup: response.data.setup,
//         delivery: response.data.delivery
//       };
//     }
    
//     res.json(joke);
//   } catch (error) {
//     console.error('Error fetching joke:', error.message);
//     res.status(500).json({ error: 'Failed to fetch joke' });
//   }
// });

// app.listen(PORT, () => {
//   console.log(`🎭 Joke Generator Server running on http://localhost:${PORT}`);
// });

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
    const response = await axios.get('https://v2.jokeapi.dev/joke/Any?safe-mode');
    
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
    let { category } = req.params;
    const lowerCategory = category.toLowerCase();
    
    // JokeAPI valid categories: general, knock-knock, programming, misc, dark, pun, spooky, christmas
    const validCategories = ['programming', 'misc', 'dark', 'pun', 'spooky', 'christmas', 'any'];
    
    if (!validCategories.includes(lowerCategory)) {
      return res.status(400).json({ 
        error: `Invalid category. Valid categories: ${validCategories.join(', ')}` 
      });
    }

    console.log(`Fetching joke from category: ${lowerCategory}`);
    
    // Build query URL - knock-knock stays as knock-knock, others lowercase
    const apiUrl = `https://v2.jokeapi.dev/joke/${lowerCategory}`;
    
    const response = await axios.get(apiUrl, {
      timeout: 5000  // 5 second timeout
    });
    
    // Check if API returned an error
    if (response.data.error) {
      console.error('JokeAPI error:', response.data);
      return res.status(500).json({ error: 'Failed to fetch joke from API' });
    }

    let joke = {};
    if (response.data.type === 'single') {
      joke = {
        type: 'single',
        text: response.data.joke
      };
    } else if (response.data.type === 'twopart') {
      joke = {
        type: 'twopart',
        setup: response.data.setup,
        delivery: response.data.delivery
      };
    } else {
      console.error('Unknown joke type:', response.data.type);
      return res.status(500).json({ error: 'Invalid joke format received' });
    }
    
    res.json(joke);
  } catch (error) {
    console.error('Error fetching joke:', error.message);
    if (error.code === 'ECONNABORTED') {
      res.status(504).json({ error: 'API request timeout' });
    } else {
      res.status(500).json({ error: 'Failed to fetch joke', details: error.message });
    }
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`🎭 Joke Generator Server running on http://localhost:${PORT}`);
});

# joke-generator
=======
# 🎭 Random Joke Generator

A simple yet fun web application that generates random jokes using the [JokeAPI](https://jokeapi.dev/).

## Features

✨ **Key Features:**
- 🎲 Get random jokes with a single click
- 📂 Filter by joke category (General, Knock-Knock, Programming, Any)
- 📱 Fully responsive design
- ⚡ Real-time API integration
- 🔄 Loading states and error handling
- 📤 Share jokes with friends
- 🎨 Beautiful gradient UI

## Tech Stack

- **Backend:** Node.js, Express.js
- **Frontend:** HTML5, CSS3, Vanilla JavaScript
- **API:** JokeAPI v2
- **Dependencies:** Axios, CORS, Dotenv

## Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Nageshwaryadav/joke-generator.git
   cd joke-generator
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create .env file** (optional)
   ```
   PORT=3000
   ```

4. **Start the server**
   ```bash
   npm start
   ```
   Or for development with auto-reload:
   ```bash
   npm run dev
   ```

5. **Open in browser**
   ```
   http://localhost:3000
   ```

## Project Structure

```
joke-generator/
├── server.js              # Express server
├── package.json           # Project configuration
├── .gitignore            # Git ignore file
├── README.md             # This file
└── public/
    ├── index.html        # Frontend HTML
    ├── style.css         # Styling
    └── script.js         # Frontend logic
```

## API Endpoints

### Get Random Joke (Any Category)
```
GET /api/joke
```

**Response:**
```json
{
  "type": "single",
  "text": "Why don't scientists trust atoms? Because they make up everything!"
}
```

Or (Two-part joke):
```json
{
  "type": "twopart",
  "setup": "Why did the programmer quit his job?",
  "delivery": "Because he didn't get arrays."
}
```

### Get Joke by Category
```
GET /api/joke/:category
```

**Valid Categories:**
- `general` - General jokes
- `knock-knock` - Knock-knock jokes
- `programming` - Programming jokes
- `Any` - Random from any category

## Usage

1. **Select a category** from the dropdown (optional)
2. **Click "Get a Joke"** button
3. **Read and enjoy** the joke!
4. **Share** the joke using the share button

## Features Explained

### 🎲 Random Joke Generation
- Fetches jokes from JokeAPI v2
- Supports both single-liner and two-part jokes
- No setup required, works out of the box

### 📂 Category Filtering
- Filter jokes by specific categories
- General, Knock-Knock, Programming jokes available
- Default is "Any" for random selection

### 🎨 Responsive Design
- Works perfectly on desktop, tablet, and mobile
- Beautiful gradient background
- Smooth animations and transitions
- Loading spinner for better UX

### 📤 Share Functionality
- Native web share API support
- Fallback to clipboard copy
- Easy one-click sharing

## Error Handling

The app gracefully handles:
- Network errors
- API failures
- Invalid category selections
- Connection timeouts

## Future Enhancements

- ✅ Save favorite jokes
- ✅ Joke history
- ✅ Dark mode
- ✅ Multiple languages
- ✅ Rating system

## External API

This project uses **JokeAPI** (Free):
- Website: [jokeapi.dev](https://jokeapi.dev/)
- No authentication required
- Rate limit: 300 requests per 15 minutes

## Contributing

Feel free to fork this project and submit pull requests!

## License

MIT License - feel free to use this project for learning and personal use.

## Author

**Nageshwaryadav** - Backend Developer
- GitHub: [@Nageshwaryadav](https://github.com/Nageshwaryadav)

## Support

If you have any questions or issues, feel free to open an issue on GitHub!

---

**Happy Joking! 😄**
# random-joke-generator

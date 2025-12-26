# AI News Today

A modern web application that provides the latest news in Artificial Intelligence and Machine Learning.

## Features

- Real-time AI news from various sources
- Search and filter functionality
- Category-based news organization
- Responsive design for all devices
- Modern UI/UX

## Tech Stack

- **Frontend**: React (with Vite)
- **Backend**: Node.js with Express
- **API**: GNews API
- **Styling**: CSS Modules

## Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd ai-news-website
```

2. Install dependencies:
```bash
npm run install:all
```

3. Set up environment variables:
```bash
# In the backend directory, create a .env file
cp backend/.env.example backend/.env
```

4. Get a free API key from [GNews](https://gnews.io/) and add it to your `.env` file:
```
GNEWS_API_KEY=your_api_key_here
```

## Running the Application

### Development Mode

To run both frontend and backend simultaneously:

```bash
npm run dev
```

This will start:
- Frontend on `http://localhost:5173`
- Backend on `http://localhost:5000`

### Production Mode

1. Build the frontend:
```bash
cd frontend && npm run build
```

2. Start the backend:
```bash
cd backend && npm start
```

## API Endpoints

- `GET /api/ai-news` - Get latest AI news
- `GET /api/ai-news/category/:category` - Get news by category
- `GET /api/health` - Health check

## Project Structure

```
ai-news-website/
├── backend/           # Node.js/Express server
│   ├── server.js      # Main server file
│   └── .env          # Environment variables
├── frontend/          # React application
│   ├── src/
│   │   ├── components/ # React components
│   │   ├── App.jsx    # Main app component
│   │   └── main.jsx   # App entry point
│   └── index.html
└── README.md
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT
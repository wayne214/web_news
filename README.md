# AI News Platform

A modern web application for AI news, built with React and Node.js. This platform provides the latest AI news with a responsive design, dark/light mode, search and filtering capabilities, and detailed news views.

## Features

- **Real-time AI News**: Fetches the latest AI-related news from multiple sources
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Dark/Light Mode**: Toggle between dark and light themes based on user preference
- **Search & Filtering**: Search by keywords and filter by categories
- **News Detail Pages**: Individual pages for each news article with full content
- **Infinite Scroll**: Load more news as you scroll
- **Skeleton Loading**: Smooth loading experience with skeleton placeholders
- **Modern UI**: Clean and intuitive user interface

## Tech Stack

- **Frontend**: React, Vite, CSS
- **Backend**: Node.js, Express
- **API**: GNews API with RSS feed fallback
- **Routing**: React Router
- **Styling**: CSS with custom properties for theming

## Prerequisites

- Node.js v18 or higher
- npm or yarn

## Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd WebNews
   ```

2. Install dependencies for both frontend and backend:
   ```bash
   # Install root dependencies
   npm install
   
   # Install frontend dependencies
   cd frontend
   npm install
   cd ..
   
   # Install backend dependencies
   cd backend
   npm install
   cd ..
   ```

## Environment Variables

Create a `.env` file in the `backend` directory with the following:

```env
GNEWS_API_KEY=your_gnews_api_key_here
PORT=5000
```

> **Note**: You can get a free API key from [GNews](https://gnews.io/). The application includes fallback mechanisms if the API key is not available.

## Running the Application

### Development Mode

1. Start the backend server:
   ```bash
   cd backend
   node server.js
   ```

2. In a new terminal, start the frontend development server:
   ```bash
   cd frontend
   npm run dev
   ```

3. Open your browser and navigate to `http://localhost:5173`

### Using npm Scripts (Alternative Method)

From the project root, you can use the concurrent script to run both servers:

```bash
npm run dev
```

This will start both the frontend and backend servers simultaneously.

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

- `GET /api/ai-news` - Get AI news articles
- `GET /api/ai-news/category/:category` - Get news by category
- `GET /api/health` - Health check endpoint

## Functionality

### Frontend Features

- **News List**: Displays a list of AI news articles with images, titles, and descriptions
- **News Detail Page**: Individual page for each news article with full content
- **Search & Filter**: Search by keywords and filter by categories
- **Theme Toggle**: Switch between dark and light modes
- **Infinite Scroll**: Automatically load more news when scrolling
- **Skeleton Loading**: Provides visual feedback during loading states

### Backend Features

- **API Proxy**: Acts as a proxy to the GNews API
- **RSS Fallback**: Uses RSS feeds as fallback when the primary API is unavailable
- **CORS Support**: Handles cross-origin requests from the frontend
- **Error Handling**: Comprehensive error handling with fallback mechanisms

## Project Structure

```
WebNews/
├── backend/          # Node.js/Express server
│   ├── server.js     # Main server file
│   └── .env          # Environment variables
├── frontend/         # React/Vite frontend
│   ├── src/
│   │   ├── components/   # React components
│   │   ├── contexts/     # React context providers
│   │   ├── utils/        # Utility functions
│   │   └── App.jsx       # Main application component
│   └── public/
├── package.json      # Root package.json for managing both projects
└── README.md
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Support

If you encounter any issues, please open an issue in the GitHub repository.
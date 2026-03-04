# 🎬 Movie Database App

A React-based movie discovery application that lets users search for movies and view detailed information including plot, cast, ratings, and genre. Built with Vite, Tailwind CSS, and the OMDB API.

## 📋 Table of Contents
- [About The Project](#about-the-project)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Installation](#installation)
- [Usage](#usage)
- [Project Structure](#project-structure)
- [API Reference](#api-reference)
- [Known Limitations](#known-limitations)
- [Future Improvements](#future-improvements)
- [Contributing](#contributing)
- [Contact](#contact)

## 🎯 About The Project

As a movie enthusiast, I found myself constantly jumping between IMDB, Wikipedia, and Rotten Tomatoes just to get all the information I wanted about a film. This app was born from that frustration – a single place to search any movie and get instant access to posters, plot summaries, cast information, and ratings from multiple sources.

The project was built over 6 days as part of a frontend development capstone, focusing on React fundamentals, API integration, and responsive design.

## ✨ Features

- **🔍 Real-time Movie Search** - Search by title with instant results
- **🎞️ Comprehensive Movie Details** - Full plot, main cast, IMDB & Rotten Tomatoes ratings, genre tags
- **📱 Fully Responsive** - Adapts seamlessly from mobile to desktop (2→6 columns)
- **🖼️ Visual Grid** - Movie posters in clean, hoverable cards
- **⚡ Optimized Performance** - Debounced search to prevent excessive API calls
- **⚠️ Robust Error Handling** - Friendly messages for no results, network issues, API errors
- **⏳ Loading States** - Smooth UX with spinner animations

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| **React 18** | Frontend library for building UI components |
| **Vite** | Build tool and development server |
| **Tailwind CSS v3** | Styling and responsive design |
| **OMDB API** | Movie data source |
| **Git/GitHub** | Version control and repository |

## 🚀 Installation

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- OMDB API key (free at [omdbapi.com](https://www.omdbapi.com/apikey.aspx))

### Step-by-Step Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/Njiru-ux/movie-db-app.git
   cd movie-db-app

### Installing dependancies
npm install

### Setting up environment variables

VITE_OMDB_API_KEY=my_api_goes_here
Note: If the .env file in .gitignore file your file wont be pushed to git

### Opening the development servers
npm run dev
Open your browser and navigate to http://localhost:5173

## Project Structure

movie-db-app/
├── src/
│   ├── components/
│   │   ├── SearchBar.jsx     # Search input with button
│   │   ├── MovieList.jsx     # Responsive grid layout
│   │   ├── MovieCard.jsx     # Individual movie display with poster
│   │   ├── MovieDetails.jsx  # Modal with full movie details
│   │   └── Loader.jsx        # Loading spinner component
│   ├── hooks/
│   │   └── useFetchMovies.js # Custom hook for API calls with debounce
│   ├── services/
│   │   └── api.js            # API configuration and functions
│   ├── App.jsx               # Main app component with state
│   ├── main.jsx              # Entry point
│   └── index.css             # Tailwind imports
├── .env                       # Environment variables (not committed)
├── .gitignore                 # Git ignore rules
├── index.html                 # HTML template
├── package.json               # Dependencies and scripts
├── tailwind.config.js         # Tailwind configuration
├── postcss.config.js          # PostCSS configuration
└── README.md                  # Project documentation

## API Reference
For this project I used OMDB API.

### Endpoints
|Endpoint|Purpose|Example
|![alt text](image.png)|![alt text](image-1.png)|?s=inception&apikey=123|
|?s=inception&apikey=123|?s=inception&apikey=123|?s=inception&apikey=123|

## Response Format
### Response Format
#### json

{
  "Search": [
    {
      "Title": "Inception",
      "Year": "2010",
      "imdbID": "tt1375666",
      "Type": "movie",
      "Poster": "https://..."
    }
  ]
}


## Limitations

|Limatations|Description|Workaround
|API Rale Limit|OMDB free tier allows 1000 requests/day|OMDB free tier allows 1000 requests/day|
|Exact Title Matching|API requires proper capitalization|Add fallback with capitalized search|
|Added fallback with capitalized search|Some movies return "Poster": "N/A"|Fallback placeholder images|
|No Pagination Yet|Only 10  results are displayed|Good time manangement|

## Future Improvements
Favorites with localStorage persistence
Pagination for search results
Dark mode toggle
YouTube trailers integration
Genre filtering
Sort by rating/year
Deploy to Netlify

## Contribution
This is a personal learning project, but feedback will be appreciated 

## Acknowledgments

OMDB API for providing free movie data
Tailwind CSS for making styling enjoyable
Vite for fast development
React Documentation for learning resources

### Let's connect
Njiru-ux - @Njiru-ux

Project Link: https://github.com/Njiru-ux/movie-db-app










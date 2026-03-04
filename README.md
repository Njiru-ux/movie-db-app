# Movie Database App

A React-based movie discovery application that lets users search for movies and view detailed information including plot, cast, ratings, and genre. Built with Vite, Tailwind CSS, and the OMDB API.

## Table of Contents
- [Installation](#installation)
- [Usage](#usage)
- [Project Structure](#project-structure)
- [API Reference](#api-reference)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Known Limitations](#known-limitations)

## Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- OMDB API key (free at omdbapi.com)

### Steps

1. **Clone the repository**
   git clone https://github.com/Njiru-ux/movie-db-app.git
   cd movie-db-app

 ### Install dependencies
npm install

### Setting up environment variables

Create a .env file in the root directory:

VITE_OMDB_API_KEY=your_api_key_here
Note:Add .env file in .gitignore so that your API key won't be pushed to GitHub.

Start the development server

npm run dev
Open your browser

Navigate to http://localhost:5173

_How to use_
Type a movie title (e.g., "Inception") in the search bar

Browse through the grid of movie cards

Click any card to view full details including plot, cast, and ratings

Click the X button or outside the modal to close

### Project Structure
movie-db-app/
├── src/
│   ├── components/
│   │   ├── SearchBar.jsx     - Search input with button
│   │   ├── MovieList.jsx     - Responsive grid layout
│   │   ├── MovieCard.jsx     - Individual movie display with poster
│   │   ├── MovieDetails.jsx  - Modal with full movie details
│   │   └── Loader.jsx        - Loading spinner component
│   ├── hooks/
│   │   └── useFetchMovies.js - Custom hook for API calls with debounce
│   ├── services/
│   │   └── api.js            - API configuration and functions
│   ├── App.jsx               - Main app component with state
│   ├── main.jsx              - Entry point
│   └── index.css             - Tailwind imports
├── .env                       - Environment variables (not committed)
├── .gitignore                 - Git ignore rules
├── index.html                 - HTML template
├── package.json               - Dependencies and scripts
├── tailwind.config.js         - Tailwind configuration
├── postcss.config.js          - PostCSS configuration
└── README.md                  - Project documentation
API Reference
This project uses the OMDB API.

Endpoints
Endpoint	Purpose	Example
?s={query}&apikey={key}	Search movies by title	?s=inception&apikey=123
?i={imdbID}&apikey={key}	Get details by IMDb ID	?i=tt1375666&apikey=123

### Response Format
_Search Response:_

{
  "Search": [
    {
      "Title": "Inception",
      "Year": "2010",
      "imdbID": "tt1375666",
      "Poster": "https://..."
    }
  ]
}

_Details Response:_

{
  "Title": "Inception",
  "Year": "2010",
  "Plot": "A thief who steals...",
  "Actors": "Leonardo DiCaprio...",
  "Ratings": [
    {"Source": "Internet Movie Database", "Value": "8.8/10"},
    {"Source": "Rotten Tomatoes", "Value": "87%"}
  ],
  "Genre": "Action, Sci-Fi"
}

### Features
Real-time movie search by title

Comprehensive movie details (plot, cast, ratings, genre)

Fully responsive design (adapts from mobile to desktop)

Movie posters in a clean grid layout

Debounced search for performance

Error handling for API issues

Loading states for better UX

### Tech Stack

React 18	Frontend library
Vite	Build tool
Tailwind CSS	Styling
OMDB API	Data source
Git/GitHub	Version control

### Limitations

Limitation	Description	Workaround
API Rate Limit	1000 requests/day	Debounced search (500ms delay)
Exact Title Matching	API requires proper capitalization	Added fallback with capitalized search
Missing Posters	Some movies return "Poster": "N/A"	Fallback placeholder images
No Pagination	Only first 10 results shown	Planned for future update

### Future Improvements

Favorites with localStorage

Pagination for search results

Dark mode toggle

Movie trailers

Genre filtering

Sort by rating/year

Netlify deployment

Contact
GitHub: @Njiru-ux

Project Link: https://github.com/Njiru-ux/movie-db-app


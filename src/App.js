import React, { useState, useEffect } from "react";
import "./App.css";

const API_KEY = "dbb8a4e5";

function App() {
  const [movies, setMovies] = useState([]);
  const [searchTerm, setSearchTerm] = useState("Batman");
  const [loading, setLoading] = useState(false);


  const fetchMovies = async (title) => {
    setLoading(true);
    const response = await fetch(
      `https://www.omdbapi.com/?apikey=${API_KEY}&s=${title}`
    );
    const data = await response.json();

    if (data.Search) {
      setMovies(data.Search);
    } else {
      setMovies([]);
    }

    setLoading(false);
  };


  useEffect(() => {
    fetchMovies(searchTerm);
  }, []);

  return (
    <div className="app">
      <h1>🎬 Movie Search App</h1>

 
      <div className="search">
        <input
          type="text"
          placeholder="Search movies..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button onClick={() => fetchMovies(searchTerm)}>Search</button>
      </div>


      {loading ? (
        <h2>Loading...</h2>
      ) : movies.length > 0 ? (
        <div className="movie-container">
          {movies.map((movie) => (
            <div className="movie-card" key={movie.imdbID}>
              <img
                src={
                  movie.Poster !== "N/A"
                    ? movie.Poster
                    : "https://via.placeholder.com/300"
                }
                alt={movie.Title}
              />
              <h3>{movie.Title}</h3>
              <p>📅 {movie.Year}</p>
            </div>
          ))}
        </div>
      ) : (
        <h2>No Movies Found</h2>
      )}
    </div>
  );
}

export default App;
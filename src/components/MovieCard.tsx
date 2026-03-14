import React from "react";
import { useNavigate } from "react-router-dom";

interface MovieCardProps {
  movie: { id: number; title: string; year: number; poster: string };
}

const MovieCard: React.FC<MovieCardProps> = ({ movie }) => {
  const navigate = useNavigate();
  return (
    <div className="movie-card" onClick={() => navigate(`/movie/${movie.id}`)}>
      <img className="movie-poster" src={movie.poster} alt={movie.title} />
      <div className="movie-content">
        <h3>{movie.title}</h3>
        <p>Year: {movie.year}</p>
      </div>
    </div>
  );
};

export default MovieCard;
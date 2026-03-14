// src/pages/Home.tsx
import { Link } from "react-router-dom";
import { movies } from "../data/movies";

interface HomeProps {
  username: string;
}

export default function Home({ username }: HomeProps) {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Welcome, {username}</h2>

      <h3>Movies</h3>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
          gap: "20px",
        }}
      >
        {movies.map((movie) => (
          <Link
            key={movie.id}
            to={`/movie/${movie.id}`}
            style={{
              display: "block",
              textAlign: "center",
              textDecoration: "none",
              color: "black",
            }}
          >
            <img
              src={movie.poster}
              alt={movie.title}
              style={{
                width: "100%",
                height: "300px",
                objectFit: "cover",
                borderRadius: "8px",
                marginBottom: "8px",
              }}
            />

            <h4 style={{ margin: "4px 0" }}>{movie.title}</h4>

            <p style={{ fontSize: "14px", color: "#555" }}>
              {movie.year} | {movie.genre}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
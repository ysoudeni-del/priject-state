// MovieList.jsx — Bootstrap 5

import MovieCard from "./MovieCard";

/**
 * MovieList
 * Props:
 *  - movies: Array<{ id, title, rate, description, posterUrl, trailer }>
 */
const MovieList = ({ movies }) => {
  return (
    <div>
      {/* Count header */}
      <div className="d-flex align-items-center justify-content-between mb-4">
        <span
          className="text-uppercase fw-semibold"
          style={{
            fontSize: "0.75rem",
            letterSpacing: "0.12em",
            color: "#7a7690",
          }}
        >
          {movies.length} film{movies.length !== 1 ? "s" : ""}
        </span>
      </div>

      {/* Empty state */}
      {movies.length === 0 ? (
        <div className="text-center py-5">
          <div style={{ fontSize: "3rem", opacity: 0.4 }}>🎬</div>
          <h5
            className="mt-3"
            style={{ color: "#3a3a55", letterSpacing: "0.1em" }}
          >
            NO FILMS FOUND
          </h5>
          <p className="small" style={{ color: "#3a3a55" }}>
            Try adjusting your filters
          </p>
        </div>
      ) : (
        <div className="row row-cols-2 row-cols-sm-3 row-cols-md-3 row-cols-lg-4 g-3">
          {movies.map((movie, index) => (
            <div
              className="col"
              key={movie.id}
              style={{
                animation: "fadeUp 0.4s ease both",
                animationDelay: `${index * 0.05}s`,
              }}
            >
              <MovieCard movie={movie} />
            </div>
          ))}
        </div>
      )}

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(14px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
};

export default MovieList;

// MovieCard.jsx — Bootstrap 5
// Movie shape from data.js: { id, title, rate, description, posterUrl, trailer }
import { useState } from "react";
import { useNavigate } from "react-router-dom";


/**
 * MovieCard
 * Props:
 *  - movie: { id, title, rate, description, posterUrl, trailer }
 *
 * Requires Bootstrap 5 in index.html:
 *   <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" />
 */
const MovieCard = ({ movie }) => {
  const { title, description, posterUrl, rate, trailer } = movie;
  const [imgError, setImgError] = useState(false);
  const [showTrailer, setShowTrailer] = useState(false);

  // rate is out of 5 in data.js
  const renderStars = (rate) =>
    Array.from({ length: 5 }, (_, i) => (
      <span
        key={i}
        style={{ color: i < rate ? "#f5c518" : "#555", fontSize: "0.8rem" }}
      >
        ★
      </span>
    ));

  const navigate = useNavigate();

  return (
    <>
      <div
        className="card h-100 border-0 shadow-sm position-relative overflow-hidden"
        style={{
          background: "#1c1c28",
          color: "#e8e4dc",
          transition: "transform 0.2s ease, box-shadow 0.2s ease",
          cursor: "pointer",
        }}
        onClick={() => navigate(`/movie/${movie.id}`)}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "translateY(-6px)";
          e.currentTarget.style.boxShadow = "0 12px 30px rgba(0,0,0,0.5)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "translateY(0)";
          e.currentTarget.style.boxShadow = "";
        }}
      >

        {/* Poster */}
        {posterUrl && !imgError ? (
          <img
            src={posterUrl}
            alt={title}
            className="card-img-top"
            style={{ aspectRatio: "2/3", objectFit: "cover" }}
            onError={() => setImgError(true)}
          />
        ) : (
          <div
            className="d-flex align-items-center justify-content-center fw-bold"
            style={{
              aspectRatio: "2/3",
              background: "linear-gradient(135deg, #1e1e30, #2a1a2e)",
              fontSize: "4rem",
              color: "#3a3a55",
            }}
          >
            {title.charAt(0).toUpperCase()}
          </div>
        )}

        {/* Rate badge */}
        <span
          className="badge position-absolute top-0 end-0 m-2 px-2 py-1"
          style={{
            background: "#f5c518",
            color: "#000",
            fontSize: "0.8rem",
            fontWeight: 700,
          }}
        >
          ⭐ {rate}/5
        </span>

        {/* Card body */}
        <div
          className="card-body d-flex flex-column p-3"
          style={{ background: "#1c1c28" }}
        >
          <h6
            className="card-title mb-1 text-truncate"
            style={{ color: "#e8e4dc", fontWeight: 600 }}
            title={title}
          >
            {title}
          </h6>

          <div className="mb-2">{renderStars(rate)}</div>

          <p
            className="card-text mb-3"
            style={{
              color: "#9a97b0",
              fontSize: "0.78rem",
              lineHeight: 1.5,
              display: "-webkit-box",
              WebkitLineClamp: 3,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
              flexGrow: 1,
            }}
          >
            {description}
          </p>

          {/* Trailer button */}
          {trailer && (
            <button
              className="btn btn-sm btn-outline-warning w-100 mt-auto"
              style={{ fontSize: "0.75rem", letterSpacing: "0.05em" }}
              onClick={() => setShowTrailer(true)}
            >
              ▶ Watch Trailer
            </button>
          )}
        </div>
      </div>

      {/* Trailer Modal */}
      {showTrailer && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
          style={{ background: "rgba(0,0,0,0.85)", zIndex: 9999 }}
          onClick={() => setShowTrailer(false)}
        >
          <div
            style={{ width: "min(90vw, 800px)", position: "relative" }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="btn-close btn-close-white position-absolute"
              style={{ top: "-32px", right: 0 }}
              onClick={() => setShowTrailer(false)}
            />
            <div className="ratio ratio-16x9">
              <iframe
                src={trailer}
                title={`${title} Trailer`}
                allowFullScreen
                style={{ border: "none", borderRadius: "6px" }}
              />
            </div>
            <p className="text-center mt-2 text-white-50 small">{title}</p>
          </div>
        </div>
      )}
    </>
  );
};

export default MovieCard;

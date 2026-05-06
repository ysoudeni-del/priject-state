import { useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";

const MovieDetails = ({ movies }) => {
  const { id } = useParams();
  const navigate = useNavigate();

  const movie = useMemo(() => {
    const numericId = Number(id);
    return movies.find((m) => m.id === numericId);
  }, [id, movies]);

  if (!movie) {
    return (
      <div
        style={{
          minHeight: "100vh",
          background: "#0a0a0f",
          color: "#e8e4dc",
          padding: "2rem",
        }}
      >
        <div style={{ maxWidth: 900 }}>
          <button
            className="btn btn-outline-warning mb-4"
            onClick={() => navigate("/")}
          >
            1 Home
          </button>
          <h2 style={{ letterSpacing: "0.06em" }}>Movie not found</h2>
        </div>
      </div>
    );
  }

  const { title, description, trailer, rate, posterUrl } = movie;

  const renderStars = (r) =>
    Array.from({ length: 5 }, (_, i) => (
      <span
        key={i}
        style={{ color: i < r ? "#f5c518" : "#555", fontSize: "1rem" }}
      >
        ★
      </span>
    ));

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0a0a0f",
        color: "#e8e4dc",
      }}
    >
      <div className="container py-4">
        <div className="d-flex align-items-center gap-2 mb-4">
          <button
            className="btn btn-outline-warning"
            onClick={() => navigate("/")}
          >
            1 Back
          </button>
          <h2 className="m-0" style={{ letterSpacing: "0.02em" }}>
            {title}
          </h2>
        </div>

        <div className="row g-4 align-items-start">
          <div className="col-12 col-lg-4">
            {posterUrl ? (
              <img
                src={posterUrl}
                alt={title}
                style={{
                  width: "100%",
                  aspectRatio: "2/3",
                  objectFit: "cover",
                  borderRadius: 10,
                  background: "#12121a",
                }}
              />
            ) : (
              <div
                style={{
                  width: "100%",
                  aspectRatio: "2/3",
                  borderRadius: 10,
                  background: "#12121a",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 700,
                  color: "#9a97b0",
                }}
              >
                {title.charAt(0).toUpperCase()}
              </div>
            )}

            <div className="mt-3">
              <div className="text-uppercase" style={{ color: "#7a7690" }}>
                Rating
              </div>
              <div className="d-flex align-items-center gap-2">
                <div>{renderStars(rate)}</div>
                <span style={{ color: "#f5c518", fontWeight: 800 }}>
                  {rate}/5
                </span>
              </div>
            </div>
          </div>

          <div className="col-12 col-lg-8">
            <div
              style={{
                background: "#12121a",
                border: "1px solid #2a2a3d",
                borderRadius: 12,
                padding: "1.25rem",
              }}
            >
              <div className="text-uppercase" style={{ color: "#7a7690", fontSize: "0.8rem" }}>
                Description
              </div>
              <p
                style={{
                  marginTop: "0.75rem",
                  color: "#9a97b0",
                  lineHeight: 1.6,
                }}
              >
                {description}
              </p>

              {trailer ? (
                <>
                  <div
                    className="text-uppercase"
                    style={{
                      color: "#7a7690",
                      fontSize: "0.8rem",
                      marginTop: "1.5rem",
                    }}
                  >
                    Trailer
                  </div>

                  <div className="ratio ratio-16x9 mt-3">
                    <iframe
                      src={trailer}
                      title={`${title} Trailer`}
                      allowFullScreen
                      style={{ border: "none", borderRadius: 8 }}
                    />
                  </div>
                </>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;


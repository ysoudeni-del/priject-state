import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import { moviesData } from "./Data";
import Filter from "./component/Filter";
import MovieList from "./component/MovieList";
import MovieDetails from "./component/MovieDetails";
import NavBar from "./component/NavBar";

const inputStyle = {
  background: "#12121a",
  border: "1px solid #2a2a3d",
  color: "#e8e4dc",
};

let nextId = moviesData.length + 1;

const App = () => {
  const [movies, setMovies] = useState(moviesData);
  const [titleQuery, setTitleQuery] = useState("");
  const [minRate, setMinRate] = useState(1);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    title: "",
    description: "",
    posterUrl: "",
    trailer: "",
    rate: "",
  });

  // Filter: match title AND rate >= minRate
  const filtered = movies.filter(
    (m) =>
      m.title.toLowerCase().includes(titleQuery.toLowerCase()) &&
      m.rate >= minRate,
  );

  const handleAdd = () => {
    setError("");
    const { title, description, posterUrl, trailer, rate } = form;
    if (!title.trim() || !description.trim()) {
      setError("Title and description are required.");
      return;
    }
    const r = parseInt(rate);
    if (isNaN(r) || r < 1 || r > 5) {
      setError("Rate must be a whole number between 1 and 5.");
      return;
    }
    setMovies([
      {
        id: nextId++,
        title: title.trim(),
        description: description.trim(),
        posterUrl,
        trailer,
        rate: r,
      },
      ...movies,
    ]);
    setForm({
      title: "",
      description: "",
      posterUrl: "",
      trailer: "",
      rate: "",
    });
  };

  return (
    <div
      style={{ minHeight: "100vh", background: "#0a0a0f", color: "#e8e4dc" }}
    >
      {/* Navbar */}
      <NavBar />

      <div className="container-fluid px-0">
        <div className="row g-0" style={{ minHeight: "calc(100vh - 68px)" }}>
          {/* ── Sidebar ── */}
          <div
            className="col-12 col-md-3 col-xl-2 p-4"
            style={{ background: "#12121a", borderRight: "1px solid #2a2a3d" }}
          >
            {/* Filter */}
            <Filter
              titleQuery={titleQuery}
              minRate={minRate}
              onTitleChange={setTitleQuery}
              onRateChange={setMinRate}
              onClear={() => {
                setTitleQuery("");
                setMinRate(1);
              }}
            />

            <hr style={{ borderColor: "#2a2a3d", margin: "1.5rem 0" }} />

            {/* Add Movie */}
            <h6
              className="text-uppercase mb-3 fw-semibold"
              style={{
                fontSize: "0.75rem",
                letterSpacing: "0.12em",
                color: "#9a97b0",
              }}
            >
              Add Movie
            </h6>

            {error && (
              <div
                className="alert alert-danger py-2 px-3 mb-3"
                style={{ fontSize: "0.78rem" }}
              >
                {error}
              </div>
            )}

            {[
              {
                label: "Title *",
                key: "title",
                placeholder: "Movie title",
                type: "text",
              },
              {
                label: "Poster URL",
                key: "posterUrl",
                placeholder: "https://…",
                type: "url",
              },
              {
                label: "Trailer URL",
                key: "trailer",
                placeholder: "YouTube embed…",
                type: "url",
              },
              {
                label: "Rate (1–5) *",
                key: "rate",
                placeholder: "1 to 5",
                type: "number",
              },
            ].map(({ label, key, placeholder, type }) => (
              <div className="mb-2" key={key}>
                <label
                  className="form-label"
                  style={{
                    fontSize: "0.7rem",
                    color: "#7a7690",
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                  }}
                >
                  {label}
                </label>
                <input
                  type={type}
                  className="form-control form-control-sm"
                  style={inputStyle}
                  placeholder={placeholder}
                  min={type === "number" ? 1 : undefined}
                  max={type === "number" ? 5 : undefined}
                  value={form[key]}
                  onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                />
              </div>
            ))}

            {/* Description textarea */}
            <div className="mb-3">
              <label
                className="form-label"
                style={{
                  fontSize: "0.7rem",
                  color: "#7a7690",
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                }}
              >
                Description *
              </label>
              <textarea
                className="form-control form-control-sm"
                style={{ ...inputStyle, resize: "vertical", minHeight: "72px" }}
                placeholder="Short synopsis…"
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
              />
            </div>

            <button
              className="btn btn-warning w-100 fw-semibold"
              style={{ letterSpacing: "0.06em", fontSize: "0.85rem" }}
              onClick={handleAdd}
            >
              + Add to Collection
            </button>
          </div>

          {/* ── Main content ── */}
          <div className="col-12 col-md-9 col-xl-10 p-4">
            <MovieList movies={filtered} />
          </div>
        </div>
      </div>

      {/* Bootstrap dark-input fix */}
      <style>{`
        .form-control::placeholder { color: #555 !important; }
        .form-control:focus {
          background: #12121a !important;
          border-color: #f5c518 !important;
          color: #e8e4dc !important;
          box-shadow: 0 0 0 0.2rem rgba(245,197,24,0.15) !important;
        }
      `}</style>
    </div>
  );
};

export default App;

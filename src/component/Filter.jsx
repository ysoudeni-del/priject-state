// Filter.jsx — Bootstrap 5
// Filters by title and rate (1–5 scale matching data.js)


/**
 * Filter
 * Props:
 *  - titleQuery     : string
 *  - minRate        : number (1–5)
 *  - onTitleChange  : (string) => void
 *  - onRateChange   : (number) => void
 *  - onClear        : () => void
 */
const Filter = ({
  titleQuery,
  minRate,
  onTitleChange,
  onRateChange,
  onClear,
}) => {
  const labelStyle = {
    fontSize: "0.7rem",
    letterSpacing: "0.1em",
    color: "#7a7690",
    textTransform: "uppercase",
  };

  return (
    <div>
      <h6
        className="text-uppercase mb-3 fw-semibold"
        style={{
          fontSize: "0.75rem",
          letterSpacing: "0.12em",
          color: "#9a97b0",
        }}
      >
        Filter
      </h6>

      {/* Title */}
      <div className="mb-3">
        <label className="form-label" style={labelStyle}>
          Search by Title
        </label>
        <input
          type="text"
          className="form-control form-control-sm"
          style={{
            background: "#12121a",
            border: "1px solid #2a2a3d",
            color: "#e8e4dc",
          }}
          placeholder="e.g. Parasite…"
          value={titleQuery}
          onChange={(e) => onTitleChange(e.target.value)}
        />
      </div>

      {/* Rate slider (1–5) */}
      <div className="mb-3">
        <label
          className="form-label d-flex justify-content-between"
          style={labelStyle}
        >
          <span>Min Rate</span>
          <span style={{ color: "#f5c518", fontWeight: 700 }}>
            {"★".repeat(minRate)}
            {"☆".repeat(5 - minRate)}
          </span>
        </label>
        <input
          type="range"
          className="form-range"
          min="1"
          max="5"
          step="1"
          value={minRate}
          onChange={(e) => onRateChange(parseInt(e.target.value))}
          style={{ accentColor: "#f5c518" }}
        />
        <div
          className="d-flex justify-content-between"
          style={{ fontSize: "0.68rem", color: "#555" }}
        >
          <span>1★</span>
          <span>2★</span>
          <span>3★</span>
          <span>4★</span>
          <span>5★</span>
        </div>
      </div>

      {/* Clear */}
      <button
        className="btn btn-sm w-100"
        style={{
          border: "1px solid #2a2a3d",
          color: "#7a7690",
          background: "transparent",
          fontSize: "0.75rem",
          letterSpacing: "0.08em",
        }}
        onClick={onClear}
      >
        ✕ Clear Filters
      </button>
    </div>
  );
};

export default Filter;

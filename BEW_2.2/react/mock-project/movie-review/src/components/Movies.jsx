export default function Movies() {
  return (
    <div className="p-7 mt-10 border shadow-sm rounded">
      <div className="d-flex align-items-center gap-3">
        {/* movie title */}
        <div className="form-field flex-grow-1 d-flex">
          <input className="checkbox" type="checkbox" id="movie-1" />
          <label htmlFor="movie-1" className="fs-4">
            How To Train Your Dragon
          </label>
        </div>

        {/* rating */}
        <div className="fs-4 fg-warning">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              type="button"
              className="border-0 bg-transparent p-0 fg-warning me-2"
              aria-label={`${n} star${n > 1 ? "s" : ""}`}
            >
              <i className="bi bi-star-fill"></i>
            </button>
          ))}
        </div>

        {/* button */}
        <button className="btn btn-outline theme-primary">
          <i className="bi bi-chevron-down me-2"></i>
          ADD REVIEW
        </button>
      </div>

      <p className="fg-4 fg-opacity-80">Updated: just now</p>
    </div>
  );
}

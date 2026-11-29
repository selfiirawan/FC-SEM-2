export default function AddMovie() {
  return (
    <div className="border p-7 mt-10 bg-1 rounded">
        <h3>Add Movie</h3>

        <form className="d-flex gap-5">
            {/* title input */}
            <div className="form-floating flex-grow-1">
                <label htmlFor="title">Title *</label>
                <input type="text" id="title" className="form-control" placeholder="Title"/>
            </div>

            {/* rating */}
            <div>
                <div className="text-muted small">Initial Rating (optional)</div>
                <div className="fs-4 fg-4">
                    {[1, 2, 3, 4, 5].map((n) => (
                        <button 
                            key={n} 
                            type="button" 
                            className="border-0 bg-transparent p-0 fg-secondary" 
                            aria-label={`${n} star${n > 1 ? 's' : ''}`} 
                        >
                            <i className="bi bi-star-fill me-3"></i>
                        </button>
                    ))}
                </div>
            </div>

            {/* button */}
            <button type="submit" className="btn-solid theme-primary" style={{width: 100}}>
                Add
            </button>
        </form>
    </div>
  );
}

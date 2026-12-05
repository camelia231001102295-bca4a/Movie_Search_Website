export default function Pagination({ page, total, onChange }) {
  const totalPages = Math.min(Math.ceil(total / 10), 100); // OMDb caps at 100 pages
  const start = Math.max(1, Math.min(page - 2, totalPages - 4));
  const end = Math.min(totalPages, start + 4);
  const pages = [];
  for (let p = start; p <= end; p++) pages.push(p);

  return (
    <nav className="pagination" aria-label="Pagination">
      <button disabled={page === 1} onClick={() => onChange(page - 1)}>‹ Prev</button>
      {start > 1 && <span className="dots">…</span>}
      {pages.map((p) => (
        <button key={p} className={p === page ? "active" : ""} onClick={() => onChange(p)}>
          {p}
        </button>
      ))}
      {end < totalPages && <span className="dots">…</span>}
      <button disabled={page === totalPages} onClick={() => onChange(page + 1)}>Next ›</button>
    </nav>
  );
}
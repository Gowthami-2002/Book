import React from "react";

function coverUrl(cover_i) {
  if (!cover_i) return null;
  return `https://covers.openlibrary.org/b/id/${cover_i}-M.jpg`;
}

export default function BookCard({ book }) {
  const title = book.title || "Untitled";
  const authors = book.author_name ? book.author_name.join(", ") : "Unknown author";
  const year = book.first_publish_year || book.publish_year ? String(book.publish_year?.[0]) : "—";
  const img = coverUrl(book.cover_i);

  return (
    <article className="card">
      <div className="cover">
        {img ? (
          <img src={img} alt={`Cover of ${title}`} loading="lazy" />
        ) : (
          <div className="placeholder">
            <svg width="48" height="64" viewBox="0 0 24 32" aria-hidden>
              <rect width="24" height="32" fill="none" stroke="#666" strokeWidth="1.4" rx="2" />
              <path d="M4 8h16M4 12h16" stroke="#666" strokeWidth="1" strokeLinecap="round" />
            </svg>
            <small>No cover</small>
          </div>
        )}
      </div>

      <div className="meta">
        <h3 className="book-title" title={title}>{title}</h3>
        <p className="book-author">{authors}</p>
        <p className="book-year">First published: {year}</p>
      </div>
    </article>
  );
}

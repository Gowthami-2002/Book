import React, { useState, useEffect, useCallback } from "react";
import SearchBar from "./SearchBar";
import BookCard from "./BookCard";
import "./App.css";

const PAGE_SIZE = 20;

export default function App() {
  const [query, setQuery] = useState("");         
  const [books, setBooks] = useState([]);         
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);            
  const [hasMore, setHasMore] = useState(false);  
  const [lastSearchedQuery, setLastSearchedQuery] = useState("");

  const fetchBooks = useCallback(async (searchQuery, pageToFetch = 1, append = false) => {
    if (!searchQuery || searchQuery.trim() === "") return;
    setLoading(true);
    setError(null);

    try {
      const url = `https://openlibrary.org/search.json?title=${encodeURIComponent(
        searchQuery
      )}&page=${pageToFetch}&limit=${PAGE_SIZE}`;

      const res = await fetch(url);
      if (!res.ok) throw new Error(`API error: ${res.status}`);

      const data = await res.json();

      const docs = data.docs || [];

      const numFound = data.numFound || 0;
      const totalFetched = (pageToFetch - 1) * PAGE_SIZE + docs.length;
      setHasMore(totalFetched < numFound);

      if (append) {
        setBooks((prev) => [...prev, ...docs]);
      } else {
        setBooks(docs);
      }

      setLastSearchedQuery(searchQuery);
    } catch (err) {
      console.error("Fetch books error", err);
      setError("Unable to fetch books. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  const handleSearch = (newQuery) => {
    if (!newQuery || newQuery.trim() === "") {
      setBooks([]);
      setPage(1);
      setHasMore(false);
      setLastSearchedQuery("");
      return;
    }
    setQuery(newQuery);
    setPage(1);
    fetchBooks(newQuery, 1, false);
  };

  const handleLoadMore = () => {
    const next = page + 1;
    setPage(next);
    fetchBooks(lastSearchedQuery, next, true);
  };

  return (
    <div className="app">
      <header className="header">
        <h1 className="title">Book Finder 📚</h1>
        <p className="subtitle">Search books by title — quick previews for students and readers.</p>
      </header>

      <main className="main">
        <SearchBar onSearch={handleSearch} initialValue={query} />

        {error && <div className="message error">{error}</div>}

        {!error && !loading && books.length === 0 && lastSearchedQuery && (
          <div className="message info">No results found for “{lastSearchedQuery}”. Try a different title.</div>
        )}

        {!error && !lastSearchedQuery && (
          <div className="message info">Type a book title (e.g., "The Hobbit") and press Search.</div>
        )}

        {loading && <div className="message loading">Loading...</div>}

        <section className="grid">
          {books.map((b, idx) => (
            <BookCard key={`${b.key ?? idx}`} book={b} />
          ))}
        </section>

        <div className="controls">
          {hasMore && !loading && (
            <button className="btn" onClick={handleLoadMore}>Load more</button>
          )}
        </div>
      </main>

      <footer className="footer">
        <small>
          Data from <a href="https://openlibrary.org" target="_blank" rel="noreferrer">Open Library</a>.
        </small>
      </footer>
    </div>
  );
}

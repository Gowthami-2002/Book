import React, { useState } from "react";

export default function SearchBar({ onSearch, initialValue = "" }) {
  const [value, setValue] = useState(initialValue);

  const submit = (e) => {
    e.preventDefault();
    onSearch(value.trim());
  };

  return (
    <form className="searchbar" onSubmit={submit}>
      <input
        className="search-input"
        type="search"
        placeholder="Search by book title (e.g., Pride and Prejudice)"
        aria-label="Search books"
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <button className="btn" type="submit">Search</button>
    </form>
  );
}

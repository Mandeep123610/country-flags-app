import { useState } from "react";

export default function SearchBar({ initialQuery = "", onSearch }) {
  const [value, setValue] = useState(initialQuery);

  function submit(e) {
    e.preventDefault();
    if (!value.trim()) return;
    onSearch(value.trim());
  }

  return (
    <div className="searchbar">
      <form onSubmit={submit}>
        <input
          type="text"
          placeholder="Search a country "
          value={value}
          onChange={(e) => setValue(e.target.value)}
          aria-label="Search countries"
        />
        <button type="submit">Search</button>
      </form>
    </div>
  );
}

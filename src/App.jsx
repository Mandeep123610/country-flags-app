import { useEffect, useRef, useState } from "react";
import SearchBar from "./components/SearchBar";
import ResultsGrid from "./components/ResultsGrid";
import "./App.css";

const API_BASE = "https://restcountries.com/v3.1/name";


async function fetchCountries(query, signal) {
  const url = `${API_BASE}/${encodeURIComponent(
    query
  )}?fields=name,flags,capital,region,subregion,population,area,languages,currencies,timezones,latlng`;
  const res = await fetch(url, { signal });
  if (!res.ok) {
    if (res.status === 404) return [];
    throw new Error(`Request failed (${res.status}): ${res.statusText}`);
  }
  return res.json();
}

export default function App() {
  const [query, setQuery] = useState("");
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searched, setSearched] = useState(false);

  const debounceRef = useRef(null);

  function handleSearch(q) {
    setQuery(q);
    setSearched(true);
  }

  useEffect(() => {
    if (!query) {
      setCountries([]);
      setError("");
      setLoading(false);
      return;
    }

    if (debounceRef.current) clearTimeout(debounceRef.current);

    debounceRef.current = setTimeout(() => {
      const controller = new AbortController();
      setLoading(true);
      setError("");

      fetchCountries(query, controller.signal)
        .then((data) => {
          setCountries(Array.isArray(data) ? data : []);
          setLoading(false);
        })
        .catch((err) => {
          if (err.name === "AbortError") return;
          setError(err.message || "Something went wrong.");
          setLoading(false);
          setCountries([]);
        });

      return () => controller.abort();
    }, 400);

    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [query]);

  return (
    <div className="app">
      <header className="header">
        <h1>Country Flags Search</h1>
        <SearchBar initialQuery={query} onSearch={handleSearch} />
      </header>

      <main className="main">
        {loading && <div className="state">Loading results…</div>}
        {!loading && error && <div className="state"> {error}</div>}
        {!loading && !error && searched && countries.length === 0 && (
          <div className="state">No countries found for “{query}”.</div>
        )}
        {!loading && !error && countries.length > 0 && (
          <ResultsGrid countries={countries} />
        )}
      </main>
    </div>
  );
}


import CountryCard from "./CountryCard";

export default function ResultsGrid({ countries }) {
  return (
    <div className="results-grid">
      {countries.map((country) => (
        <CountryCard key={country.cca3 || country.name.common} country={country} />
      ))}
    </div>
  );
}

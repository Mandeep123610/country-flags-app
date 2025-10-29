import { useState } from "react";

export default function CountryCard({ country }) {
  const [showModal, setShowModal] = useState(false);

  const name = country?.name?.common ?? "Unknown";
  const officialName = country?.name?.official ?? "N/A";
  const flag =
    country?.flags?.svg ||
    country?.flags?.png ||
    "https://via.placeholder.com/300x200?text=No+Flag";

  const capital = country?.capital?.[0] ?? "N/A";
  const region = country?.region ?? "N/A";
  const subregion = country?.subregion ?? "N/A";
  const population = country?.population?.toLocaleString() ?? "N/A";
  const area = country?.area ? `${country.area.toLocaleString()} km²` : "N/A";
  const currencies = country?.currencies
    ? Object.values(country.currencies)
        .map((c) => `${c.name} (${c.symbol || ""})`)
        .join(", ")
    : "N/A";
  const languages = country?.languages
    ? Object.values(country.languages).join(", ")
    : "N/A";
  const timezones =
    country?.timezones && country.timezones.length
      ? country.timezones.join(", ")
      : "N/A";
  const latlng = country?.latlng?.length === 2 ? country.latlng : null;

  return (
    <>
      <div className="country-card">
        <img src={flag} alt={`${name} flag`} className="flag-image" />

        {/*  Country name and button in one row */}
        <div className="country-info">
          <h3 className="country-name">{name}</h3>
          <button className="learn-more" onClick={() => setShowModal(true)}>
            Learn More
          </button>
        </div>
      </div>

      {/*  Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button className="close-btn" onClick={() => setShowModal(false)}>
              ✕
            </button>

            <img src={flag} alt={`${name} flag`} className="modal-flag" />
            <h2>{name}</h2>
            <p className="official-name">{officialName}</p>

            <hr />

            <div className="info-grid">
              <div><strong>CAPITAL:</strong> {capital}</div>
              <div><strong>REGION:</strong> {region}</div>
              <div><strong>SUBREGION:</strong> {subregion}</div>
              <div><strong>POPULATION:</strong> {population}</div>
              <div><strong>AREA:</strong> {area}</div>
              <div><strong>CURRENCIES:</strong> {currencies}</div>
              <div><strong>LANGUAGES:</strong> {languages}</div>
              <div><strong>TIMEZONES:</strong> {timezones}</div>
            </div>

            {latlng && (
              <a
                href={`https://www.google.com/maps?q=${latlng[0]},${latlng[1]}`}
                target="_blank"
                rel="noopener noreferrer"
                className="map-link"
              >
                View on Google Maps
              </a>
            )}
          </div>
        </div>
      )}
    </>
  );
}

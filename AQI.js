import { useState } from "react";

function AQI() {
  const [search, setSearch] = useState("");

  const data = [
    { city: "Delhi", country: "India", aqi: 180 },
    { city: "Mumbai", country: "India", aqi: 95 },
    { city: "New York", country: "USA", aqi: 60 },
    { city: "London", country: "UK", aqi: 70 },
    { city: "Tokyo", country: "Japan", aqi: 65 }
  ];

  const getStatus = (aqi) => {
    if (aqi <= 80) return ["Good", "good"];
    if (aqi <= 150) return ["Moderate", "moderate"];
    return ["Poor", "poor"];
  };

  return (
    <div className="container">
      <h1>Air Quality Index Dashboard</h1>

      <input
        className="search-bar"
        placeholder="Search AQI..."
        onChange={(e) => setSearch(e.target.value)}
      />

      <table>
        <thead>
          <tr>
            <th>City</th>
            <th>Country</th>
            <th>AQI</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {data
            .filter((d) =>
              d.city.toLowerCase().includes(search.toLowerCase())
            )
            .map((d, i) => {
              const [status, cls] = getStatus(d.aqi);
              return (
                <tr key={i}>
                  <td>{d.city}</td>
                  <td>{d.country}</td>
                  <td>{d.aqi}</td>
                  <td className={cls}>{status}</td>
                </tr>
              );
            })}
        </tbody>
      </table>
    </div>
  );
}

export default AQI;
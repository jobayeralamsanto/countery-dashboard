import { useEffect, useState } from "react";
import axios from "axios";
import useDebounce from "../hooks/useDebounce";
import SearchBar from "../component/SearchBar";
import CountryCards from "../component/CountryCards";
import WeatherCard from "../component/WeatherCard";
import OtherInfo from "../component/OtherInfo";
import Charts from "../component/Charts";
import Maps from "../component/Maps";

export default function Dashboard() {
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query);

  const [country, setCountry] = useState(null);
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!debouncedQuery) return;

    const fetchData = async () => {
      try {
        setLoading(true);
        setError("");

        // Country API
        const countryRes = await axios.get(`https://restcountries.com/v3.1/name/${debouncedQuery}`);
        const c = countryRes.data[0];
        setCountry(c);

        // Weather API
        const { latlng } = c;
        const weatherRes = await axios.get(`https://api.open-meteo.com/v1/forecast?latitude=${latlng[0]}&longitude=${latlng[1]}&current_weather=true`);
        setWeather(weatherRes.data.current_weather);
      } catch (err) {
        setError("Country not found");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [debouncedQuery]);

  return (
    <div className="dashboard container mx-auto p-4 space-y-6">
      <SearchBar value={query} onChange={setQuery} />

      {loading && <p className="text-black dark:text-white">Loading...</p>}
      {error && <p className="error text-black dark:text-white">{error}</p>}

      {country && (
        <>
          <CountryCards country={country} weather={weather} />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Charts country={country} />
            <Maps country={country} />
            <WeatherCard weather={weather} />
            <OtherInfo country={country} />
          </div>
        </>
      )}
    </div>
  );
}

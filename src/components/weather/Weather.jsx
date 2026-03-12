import { useState, useEffect } from 'react';
import { API_KEY } from './constants';
import WeatherSelect from './WeatherSelect';
import CurrentWeather from './CurrentWeather';
import HourlyWeather from './HourlyWeather';

const Weather = () => {
  const [city, setCity] = useState('Tashkent');
  const [searchQuery, setSearchQuery] = useState('');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const currentCity = searchQuery.trim() || city;

  useEffect(() => {
    if (!currentCity) return;
    setLoading(true);
    setError(null);
    const fetchWeather = async () => {
      try {
        const url = `https://api.weatherapi.com/v1/forecast.json?q=${encodeURIComponent(currentCity)}&key=${API_KEY}`;
        const res = await fetch(url);
        if (!res.ok) throw new Error('Ob-havo ma\'lumotlari topilmadi');
        const json = await res.json();
        setData(json);
      } catch (err) {
        setError(err.message);
        setData(null);
      } finally {
        setLoading(false);
      }
    };
    fetchWeather();
  }, [currentCity]);

  const hours = data?.forecast?.forecastday?.[0]?.hour ?? [];

  return (
    <section className="rounded-2xl bg-dark-card border border-dark-border overflow-hidden">
      <WeatherSelect
        city={city}
        onCityChange={setCity}
        onSearch={setSearchQuery}
      />

      {loading && (
        <div className="p-8 text-center">
          <p className="text-gray-400">Ob-havo yuklanmoqda...</p>
        </div>
      )}

      {error && !loading && (
        <div className="p-8 text-center">
          <p className="text-red-400">{error}</p>
        </div>
      )}

      {data && !loading && (
        <>
          <CurrentWeather location={data.location} current={data.current} />
          <HourlyWeather hours={hours} />
        </>
      )}
    </section>
  );
};

export default Weather;

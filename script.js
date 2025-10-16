import { useState } from 'react';
import { Cloud, CloudRain, Sun, Droplets } from 'lucide-react';

export default function WeatherApp() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const mockWeatherData = {
    'london': { temp: 15, humidity: 72, condition: 'Cloudy', icon: 'cloud' },
    'new york': { temp: 22, humidity: 65, condition: 'Clear', icon: 'sun' },
    'paris': { temp: 18, humidity: 68, condition: 'Rainy', icon: 'rain' },
    'tokyo': { temp: 24, humidity: 58, condition: 'Clear', icon: 'sun' },
    'sydney': { temp: 26, humidity: 55, condition: 'Clear', icon: 'sun' },
    'dubai': { temp: 38, humidity: 35, condition: 'Clear', icon: 'sun' },
    'seattle': { temp: 14, humidity: 75, condition: 'Rainy', icon: 'rain' },
    'miami': { temp: 28, humidity: 80, condition: 'Cloudy', icon: 'cloud' },
  };

  const getWeatherIcon = (condition) => {
    switch (condition) {
      case 'Clear':
        return <Sun className="w-16 h-16 text-yellow-400" />;
      case 'Cloudy':
        return <Cloud className="w-16 h-16 text-gray-400" />;
      case 'Rainy':
        return <CloudRain className="w-16 h-16 text-blue-400" />;
      default:
        return <Sun className="w-16 h-16 text-yellow-400" />;
    }
  };

  const handleSearch = () => {
    if (!city.trim()) {
      setError('Please enter a city name');
      return;
    }

    setLoading(true);
    setError('');
    setWeather(null);

 
    setTimeout(() => {
      const normalizedCity = city.toLowerCase().trim();
      
      if (mockWeatherData[normalizedCity]) {
        setWeather({
          city: city.charAt(0).toUpperCase() + city.slice(1),
          ...mockWeatherData[normalizedCity],
        });
        setError('');
      } else {
        setError(`Weather data not found for "${city}". Try: London, New York, Paris, Tokyo, Sydney, Dubai, Seattle, or Miami`);
        setWeather(null);
      }
      
      setLoading(false);
    }, 500);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 via-blue-500 to-purple-600 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
        <h1 className="text-4xl font-bold text-gray-800 mb-2 text-center">Weather App</h1>
        <p className="text-gray-600 text-center mb-8">Check the weather for any city</p>

        <div className="space-y-4">
          <div className="flex gap-2">
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Enter city name..."
              className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 transition"
            />
            <button
              onClick={handleSearch}
              disabled={loading}
              className="px-6 py-3 bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-600 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Loading...' : 'Search'}
            </button>
          </div>
        </div>

        {error && (
          <div className="mt-6 p-4 bg-red-100 border border-red-400 rounded-lg text-red-700 text-sm">
            {error}
          </div>
        )}

        {weather && (
          <div className="mt-8 space-y-6">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-gray-800 mb-2">{weather.city}</h2>
              <div className="flex justify-center mb-4">
                {getWeatherIcon(weather.condition)}
              </div>
              <p className="text-2xl font-bold text-gray-700 mb-2">{weather.condition}</p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gradient-to-br from-orange-100 to-orange-50 p-4 rounded-lg text-center">
                <p className="text-gray-600 text-sm font-medium mb-1">Temperature</p>
                <p className="text-3xl font-bold text-orange-600">{weather.temp}°C</p>
              </div>
              <div className="bg-gradient-to-br from-blue-100 to-blue-50 p-4 rounded-lg text-center">
                <div className="flex justify-center mb-1">
                  <Droplets className="w-5 h-5 text-blue-600" />
                </div>
                <p className="text-gray-600 text-sm font-medium mb-1">Humidity</p>
                <p className="text-3xl font-bold text-blue-600">{weather.humidity}%</p>
              </div>
            </div>

            <button
              onClick={() => setCity('')}
              className="w-full mt-6 px-4 py-2 bg-gray-100 text-gray-800 font-semibold rounded-lg hover:bg-gray-200 transition"
            >
              Search Another City
            </button>
          </div>
        )}

        {!weather && !error && (
          <div className="mt-8 p-6 bg-gray-50 rounded-lg text-center">
            <p className="text-gray-600 text-sm mb-3">Try these cities:</p>
            <div className="flex flex-wrap gap-2 justify-center">
              {['London', 'New York', 'Paris', 'Tokyo'].map(c => (
                <button
                  key={c}
                  onClick={() => {
                    setCity(c);
                    setTimeout(() => {
                      const normalizedCity = c.toLowerCase();
                      if (mockWeatherData[normalizedCity]) {
                        setWeather({
                          city: c,
                          ...mockWeatherData[normalizedCity],
                        });
                      }
                    }, 0);
                  }}
                  className="px-3 py-1 bg-blue-200 text-blue-800 text-xs font-medium rounded-full hover:bg-blue-300 transition"
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

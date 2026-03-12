import { VILOYATLAR } from './constants';

const WeatherSelect = ({ city, onCityChange, onSearch }) => {
  const handleSearch = (e) => {
    e.preventDefault();
    const q = (e.target.elements?.search?.value || '').trim();
    if (q) onSearch(q);
  };

  return (
    <div className="p-4 sm:p-6 border-b border-dark-border flex flex-wrap items-center gap-3">
      <label className="text-gray-400 text-sm font-medium">Viloyat:</label>
      <select
        value={city}
        onChange={(e) => {
          onCityChange(e.target.value);
          onSearch('');
        }}
        className="bg-dark-bg border border-dark-border rounded-lg px-4 py-2 text-gray-100 focus:outline-none focus:ring-2 focus:ring-accent"
      >
        {VILOYATLAR.map((v) => (
          <option key={v.name} value={v.name}>
            {v.label}
          </option>
        ))}
      </select>
      <span className="text-gray-500">yoki</span>
      <form onSubmit={handleSearch} className="flex gap-2 flex-1 min-w-0">
        <input
          name="search"
          type="text"
          placeholder="Shahar nomini yozing..."
          className="flex-1 min-w-0 bg-dark-bg border border-dark-border rounded-lg px-4 py-2 text-gray-100 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-accent"
        />
        <button
          type="submit"
          className="px-4 py-2 rounded-lg bg-accent text-white font-medium hover:opacity-90"
        >
          Qidirish
        </button>
      </form>
    </div>
  );
};

export default WeatherSelect;

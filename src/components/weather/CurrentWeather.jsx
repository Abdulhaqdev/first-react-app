import { iconUrl } from './utils';

const CurrentWeather = ({ location, current }) => {
  if (!location || !current) return null;

  return (
    <div className="p-8 text-center border-b border-dark-border">
      <h2 className="text-2xl font-semibold text-gray-100 mb-1">
        {location.name}
      </h2>
      <p className="text-gray-400 text-sm mb-4">
        {location.region && `${location.region}, `}
        {location.country}
      </p>
      <div className="flex items-center justify-center gap-4">
        <img
          src={iconUrl(current.condition?.icon)}
          alt={current.condition?.text}
          className="w-16 h-16"
        />
        <div className="text-left">
          <p className="text-5xl font-bold text-white">
            {Math.round(current.temp_c ?? 0)}°C
          </p>
          <p className="text-gray-300">{current.condition?.text}</p>
        </div>
      </div>
    </div>
  );
};

export default CurrentWeather;

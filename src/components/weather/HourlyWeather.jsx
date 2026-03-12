import { formatTime, iconUrl } from './utils';

const HourlyWeather = ({ hours = [] }) => {
  if (!hours.length) return null;

  return (
    <div className="p-6">
      <h3 className="text-lg font-medium text-gray-200 mb-4">
        Soatlik ob-havo
      </h3>
      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-thin">
        {hours.map((hour) => (
          <div
            key={hour.time_epoch}
            className="flex-shrink-0 w-20 rounded-xl bg-dark-bg border border-dark-border p-3 text-center"
          >
            <p className="text-sm text-gray-400 font-medium">
              {formatTime(hour.time)}
            </p>
            <img
              src={iconUrl(hour.condition?.icon)}
              alt={hour.condition?.text}
              className="w-8 h-8 mx-auto my-1"
            />
            <p className="text-lg font-semibold text-white">
              {Math.round(hour.temp_c)}°
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HourlyWeather;

export const formatTime = (timeStr) => {
  if (!timeStr) return '--:--';
  const part = timeStr.split(' ')[1];
  return part ? part.slice(0, 5) : '--:--';
};

export const iconUrl = (icon) =>
  icon ? (icon.startsWith('//') ? `https:${icon}` : icon) : '';

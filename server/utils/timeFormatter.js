const formatTime = (seconds) => {
  if (!seconds || isNaN(seconds)) return '0.00';
  
  const totalSeconds = parseFloat(seconds);
  
  if (totalSeconds < 60) {
    return totalSeconds.toFixed(2);
  }
  
  const minutes = Math.floor(totalSeconds / 60);
  const remainingSeconds = totalSeconds % 60;
  
  return `${minutes}:${remainingSeconds.toFixed(2).padStart(5, '0')}`;
};

const parseTime = (timeString) => {
  if (!timeString) return 0;
  
  const str = timeString.toString().trim();
  
  if (str.includes(':')) {
    const parts = str.split(':');
    const minutes = parseInt(parts[0]);
    const seconds = parseFloat(parts[1]);
    return minutes * 60 + seconds;
  }
  
  return parseFloat(str);
};

module.exports = { formatTime, parseTime };

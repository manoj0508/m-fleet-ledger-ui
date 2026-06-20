export const normalizeArray = (data) => {
  if (!data) return [];
  return Array.isArray(data) ? data : [data];
};

export const getVehicleId = (vehicle) => vehicle?.Id ?? vehicle?.id ?? vehicle?.vehicleId;

export const extractUsersFromTrips = (trips) => {
  const userMap = new Map();
  trips.forEach((trip) => {
    [trip.driver, trip.customer].forEach((user) => {
      if (user?.userId && !userMap.has(user.userId)) {
        userMap.set(user.userId, user);
      }
    });
  });
  return Array.from(userMap.values());
};

export const formatDate = (date) => {
  if (!date) return '—';
  // If date is already in DD-MM-YYYY format, return it
  if (/^\d{2}-\d{2}-\d{4}$/.test(date)) {
    return date;
  }
  // If date is in YYYY-MM-DD format, convert to DD-MM-YYYY
  if (/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    const [year, month, day] = date.split('-');
    return `${day}-${month}-${year}`;
  }
  return date;
};

export const formatTime = (time) => {
  if (!time) return '—';
  // If already in HH:MM AM/PM format, return it
  if (/\s(AM|PM)$/.test(time)) {
    return time;
  }
  // If in HH:MM:SS format, extract HH:MM and convert to 12-hour with AM/PM
  if (/^\d{2}:\d{2}(:\d{2})?$/.test(time)) {
    const [hours, minutes] = time.split(':');
    const hour = parseInt(hours, 10);
    const meridiem = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${String(displayHour).padStart(2, '0')}:${minutes} ${meridiem}`;
  }
  return time;
};

export const downloadBlob = (blob, filename) => {
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.URL.revokeObjectURL(url);
};

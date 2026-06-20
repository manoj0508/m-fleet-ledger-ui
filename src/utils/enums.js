export const USER_TYPES = ['OWNER', 'DRIVER', 'CUSTOMER', 'ADMIN'];

export const SEATING_CAPACITY = [
  'TWO', 'FOUR', 'SIX', 'SEVEN', 'EIGHT', 'NINE', 'TEN',
  'TWELVE', 'FOURTEEN', 'SEVENTEEN', 'TWENTY', 'THIRTY', 'FORTY', 'FIFTY',
];

export const BODY_TYPES = [
  'HATCHBACK', 'SEDAN', 'SUV', 'MUV', 'COUPE', 'CONVERTIBLE', 'WAGON',
  'PICKUP_TRUCK', 'VAN', 'MINI_BUS', 'BUS', 'TRUCK', 'TANKER', 'TRAILER',
];

export const VEHICLE_TYPES = ['CAR', 'TRUCK', 'BUS', 'VAN', 'BIKE'];

export const formatEnumLabel = (value) => {
  if (!value) return '';
  return value
    .split('_')
    .map((word) => word.charAt(0) + word.slice(1).toLowerCase())
    .join(' ');
};

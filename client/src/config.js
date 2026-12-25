// Set in client/.env.development and client/.env.production
export const API_URL = import.meta.env.VITE_API_URL;

// New pictures are stored as full addresses; older ones are file names on the server
export const pictureUrl = (picture) =>
  /^https?:\/\//.test(picture) ? picture : `${API_URL}/assets/${picture}`;

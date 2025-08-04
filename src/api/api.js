import axios from 'axios';

const API = axios.create({ baseURL: import.meta.env.VITE_API_BASE_URL });

// Users
export const fetchUsers = () => API.get('/users');
export const createUser = (name) => API.post('/users', { name });

// Claim Points
export const claimPoints = (userId) => API.post('/claim_points', { userId });

// Leaderboard & History
export const fetchLeaderboard = () => API.get('/leaderboard');
export const fetchClaimHistory = () => API.get('/claim_history');

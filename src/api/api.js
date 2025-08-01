import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:5000/api' });

// Users
export const fetchUsers = () => API.get('/users');
export const createUser = (name) => API.post('/users', { name });

// Claim Points
export const claimPoints = (userId) => API.post('/claim_points', { userId });

// Leaderboard & History
export const fetchLeaderboard = () => API.get('/leaderboard');
export const fetchClaimHistory = () => API.get('/claim_history');

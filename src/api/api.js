import axios from 'axios';
import { configDotenv } from 'dotenv';

configDotenv();

const API_URL = process.env.BASE_URL;

export const getUsers = () => axios.get(`${API_URL}/users`);
export const addUser = (name) => axios.post(`${API_URL}/users`, { name });
export const claimPoints = (userId) => axios.post(`${API_URL}/claim_points`, { userId });
export const getLeaderBoard = () => axios.get(`${API_URL}/leaderboard`);
export const getHistoryClaimPoints = () => axios.get(`${API_URL}/claim_history`);
import { useEffect, useState } from 'react';
import { fetchLeaderboard } from '../api/api';

export default function Leaderboard({ refreshTrigger }) {
  const [leaderboard, setLeaderboard] = useState([]);

  useEffect(() => {
    loadLeaderboard();
  }, [refreshTrigger]);

  const loadLeaderboard = async () => {
    const res = await fetchLeaderboard();
    setLeaderboard(res.data);
  };

  return (
    <div>
      <h3>Leaderboard</h3>
      <ol>
        {leaderboard.map(user => (
          <li key={user._id}>
            {user.name} – {user.totalPoints} pts
          </li>
        ))}
      </ol>
    </div>
  );
}

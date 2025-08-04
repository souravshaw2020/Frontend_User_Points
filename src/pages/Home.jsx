import { useState } from 'react';
import Users from '../components/Users';
import Leaderboard from '../components/Leaderboard';
import ClaimHistoryPoints from '../components/ClaimHistoryPoints';

export default function Home() {
  const [refresh, setRefresh] = useState(false);

  const handleClaimed = () => {
    setRefresh(!refresh);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Points Claim System</h1>
      <Users onClaimed={handleClaimed} />
      <Leaderboard refreshTrigger={refresh} />
      <ClaimHistoryPoints refreshTrigger={refresh} />
    </div>
  );
}

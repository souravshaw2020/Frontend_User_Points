import { useState } from 'react';
import Users from '../components/Users';

export default function Home() {
  const [refresh, setRefresh] = useState(false);

  const handleClaimed = () => {
    setRefresh(!refresh);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Points Claim System</h1>
      <Users onClaimed={handleClaimed} />
    </div>
  );
}

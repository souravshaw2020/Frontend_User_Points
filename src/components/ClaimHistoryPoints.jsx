import { useEffect, useState } from 'react';
import { fetchClaimHistory } from '../api/api';

export default function ClaimHistoryPoints({ refreshTrigger }) {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    loadHistory();
  }, [refreshTrigger]);

  const loadHistory = async () => {
    const res = await fetchClaimHistory();
    setHistory(res.data);
  };

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Points Claim History</h2>
       <table className="min-w-full bg-white border border-gray-300">
        <thead>
          <tr>
            <th className="border px-4 py-2">Name</th>
            <th className="border px-4 py-2">Points</th>
            <th className="border px-4 py-2">Claimed At</th>
          </tr>
        </thead>
        <tbody>
          {history.flatMap((entry) =>
            entry.pointsClaim.map((claim, index) => (
              <tr key={`${entry._id}-${index}`}>
                <td className="border px-4 py-2">{entry.user.name}</td>
                <td className="border px-4 py-2">{claim.points}</td>
                <td className="border px-4 py-2">{new Date(claim.claimedAt).toLocaleString()}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

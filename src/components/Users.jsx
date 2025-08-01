import { useEffect, useState } from 'react';
import { fetchUsers, createUser, claimPoints } from '../api/api';

export default function Users({ onClaimed }) {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState('');
  const [newUserName, setNewUserName] = useState('');

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    const res = await fetchUsers();
    setUsers(res.data);
  };

  const handleAddUser = async () => {
    if (newUserName.trim() === '') return;
    await createUser(newUserName);
    setNewUserName('');
    loadUsers();
  };

  const handleClaimPoints = async () => {
    if (!selectedUser) return alert('Please select a user.');
    const res = await claimPoints(selectedUser);
    alert(`User got ${res.data.points} points!`);
    onClaimed(); // Notify parent to refresh leaderboard/history
  };

  return (
    <div>
      <select onChange={(e) => setSelectedUser(e.target.value)} value={selectedUser}>
        <option value="">Select User</option>
        {users.map(user => (
          <option key={user._id} value={user._id}>{user.name}</option>
        ))}
      </select>
      <button onClick={handleClaimPoints}>Claim Points</button>

      <div>
        <input
          type="text"
          placeholder="New User Name"
          value={newUserName}
          onChange={(e) => setNewUserName(e.target.value)}
        />
        <button onClick={handleAddUser}>Add User</button>
      </div>
    </div>
  );
}

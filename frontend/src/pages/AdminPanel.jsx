import { useEffect, useState } from "react";
import API from "../api/axios";

export default function AdminPanel() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    API.get("/admin/pending").then((res) => {
      setUsers(res.data);
    });
  }, []);

  const verify = async (id) => {
    await API.put(`/admin/verify/${id}`);
    alert("Verified");
    setUsers(users.filter((u) => u._id !== id));
  };

  return (
    <div>
      <h2>Pending Linguists</h2>
      {users.map((user) => (
        <div key={user._id}>
          {user.name} - {user.email}
          <button onClick={() => verify(user._id)}>Verify</button>
        </div>
      ))}
    </div>
  );
}

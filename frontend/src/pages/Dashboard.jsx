import { useEffect, useState } from "react";
import API from "../api/axios";

export default function Dashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    API.get("/dashboard").then((res) => {
      setData(res.data);
    });
  }, []);

  if (!data) return <p>Loading...</p>;

  return (
    <div>
      <h2>Dashboard</h2>
      <p>Total Earnings: {data.totalEarnings}</p>
      <p>Wallet Balance: {data.walletBalance}</p>
      <p>Total Contributions: {data.totalContributions}</p>
      <p>Pending: {data.pendingContributions}</p>
      <p>Completed: {data.completedContributions}</p>
      <p>Total Reviews Given: {data.totalReviewsGiven}</p>
    </div>
  );
}

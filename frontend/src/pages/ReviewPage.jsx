import { useState } from "react";
import API from "../api/axios";

export default function ReviewPage() {
  const [contributionId, setContributionId] = useState("");
  const [rating, setRating] = useState(true);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await API.post("/reviews", { contributionId, rating });
    alert("Review submitted");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Submit Review</h2>
      <input
        placeholder="Contribution ID"
        onChange={(e) => setContributionId(e.target.value)}
      />
      <select onChange={(e) => setRating(e.target.value === "true")}>
        <option value="true">Positive</option>
        <option value="false">Negative</option>
      </select>
      <button type="submit">Submit Review</button>
    </form>
  );
}

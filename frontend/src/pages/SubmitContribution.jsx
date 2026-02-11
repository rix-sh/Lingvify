import { useState } from "react";
import API from "../api/axios";

export default function SubmitContribution() {
  const [content, setContent] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    await API.post("/contributions", { content });
    alert("Submitted! 50% payment allocated.");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Submit Contribution</h2>
      <textarea onChange={(e) => setContent(e.target.value)} />
      <button type="submit">Submit</button>
    </form>
  );
}

import { useState } from "react";

export default function Contact() {
  const [message, setMessage] = useState("");

  const handleSubmit = () => {
    alert(`Message sent: ${message}`);
  };

  return (
    <div className="max-w-md mx-auto mt-8 bg-white p-6 rounded shadow">
      <h1 className="text-xl font-bold mb-4">Contact Us</h1>
      <label>Message:</label>
      <input
        type="text"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        className="border w-full p-2 my-2 rounded"
      />
      <button
        onClick={handleSubmit}
        className="bg-teal-500 text-white px-4 py-2 rounded"
      >
        Send Message
      </button>
    </div>
  );
}
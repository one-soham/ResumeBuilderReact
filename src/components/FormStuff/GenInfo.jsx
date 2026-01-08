import { useState } from "react";
import "./cardStyle.css";

export default function GenInfo({ onSubmitView }) {
  const [data, setData] = useState({
    name: "",
    phoneNumber: "",
    email: "",
    github: "",
  });
  const [editing, setEditing] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setData((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    const { name, phoneNumber, email, github } = data;
    if (!name || !phoneNumber || !email || !github) return;

    onSubmitView({ ...data });
    setEditing(true);
  }

  return (
    <div id="gen-info" className="card">
      <form onSubmit={handleSubmit}>
        <label htmlFor="name">Name</label>
        <input
          type="text"
          name="name"
          value={data.name}
          onChange={(e) => handleChange(e)}
        />
        <label htmlFor="phoneNumber">Phone Number</label>
        <input
          type="number"
          name="phoneNumber"
          value={data.phoneNumber}
          onChange={(e) => handleChange(e)}
        />
        <label htmlFor="email">Email</label>
        <input
          type="text"
          name="email"
          value={data.email}
          onChange={(e) => handleChange(e)}
        />
        <label htmlFor="github">Github</label>
        <input
          type="text"
          name="github"
          value={data.github}
          onChange={(e) => handleChange(e)}
        />
        <div className="form-btns">
          <button type="submit" id="gen-button">
            Submit
          </button>
        </div>
      </form>
    </div>
  );
}

import { useState } from "react";
import "./cardStyle.css";

export default function ExpInfo({ listView, onSubmitView }) {
  const [data, setData] = useState({
    companyName: "",
    jobRole: "",
    description: "",
    startDate: "",
    endDate: "",
  });
  const [editing, setEditing] = useState(null);

  function handleChange(e) {
    const { name, value } = e.target;
    setData((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    const { companyName, jobRole, description, startDate, endDate } = data;
    if (!companyName || !jobRole || !description || !startDate || !endDate)
      return;

    if (editing !== null) {
      onSubmitView((prev) =>
        prev.map((element, index) =>
          editing === index ? { ...data } : element
        )
      );
      setEditing(null);
    } else {
      onSubmitView((prev) => [...prev, { ...data }]);
    }

    setData({
      companyName: "",
      jobRole: "",
      description: "",
      startDate: "",
      endDate: "",
    });
  }

  function handleCancel() {
    setData({
      companyName: "",
      jobRole: "",
      description: "",
      startDate: "",
      endDate: "",
    });
    setEditing(null);
  }

  function handleEdit(index) {
    setData({ ...listView[index] });
    setEditing(index);
  }

  function handleDelete(index) {
    onSubmitView((prev) => prev.filter((_, i) => i !== index));
    if (index === editing) {
      setData({
        companyName: "",
        jobRole: "",
        description: "",
        startDate: "",
        endDate: "",
      });
      setEditing(null);
    }
  }

  return (
    <div id="exp-info" className="card">
      <form onSubmit={handleSubmit}>
        <label htmlFor="companyName">Name of Company</label>
        <input
          type="text"
          name="companyName"
          value={data.companyName}
          onChange={(e) => handleChange(e)}
        />
        <label htmlFor="jobRole">Job Role</label>
        <input
          type="text"
          name="jobRole"
          value={data.jobRole}
          onChange={(e) => handleChange(e)}
        />
        <label htmlFor="description">Description</label>
        <input
          type="text"
          name="description"
          value={data.description}
          onChange={(e) => handleChange(e)}
        />
        <label htmlFor="startDate">Start Date</label>
        <input
          type="text"
          name="startDate"
          value={data.startDate}
          onChange={(e) => handleChange(e)}
        />
        <label htmlFor="endDate">End Date</label>
        <input
          type="text"
          name="endDate"
          value={data.endDate}
          onChange={(e) => handleChange(e)}
        />
        <div className="form-btns">
          <button type="submit">Submit</button>
          {editing !== null && (
            <button type="button" onClick={handleCancel}>
              Cancel
            </button>
          )}
        </div>
      </form>

      <ul className="field-list-items">
        {listView.map((element, index) => {
          return (
            <li key={index}>
              {element.companyName}
              <span className="list-btns">
                <button className="edit-btn" onClick={() => handleEdit(index)}>
                  Edit
                </button>
                <button
                  className="delete-btn"
                  onClick={() => handleDelete(index)}
                >
                  Delete
                </button>
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

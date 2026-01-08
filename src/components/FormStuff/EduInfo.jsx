import { useState } from "react";
import "./cardStyle.css";

export default function EduInfo({ listView, onSubmitView }) {
  const [data, setData] = useState({
    instituteName: "",
    degree: "",
    grade: "",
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

    const { instituteName, degree, grade, startDate, endDate } = data;
    if (!instituteName || !degree || !grade || !startDate || !endDate) return;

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
      instituteName: "",
      degree: "",
      grade: "",
      startDate: "",
      endDate: "",
    });
  }

  function handleCancel() {
    setData({
      instituteName: "",
      degree: "",
      grade: "",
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
        instituteName: "",
        degree: "",
        grade: "",
        startDate: "",
        endDate: "",
      });
      setEditing(null);
    }
  }

  return (
    <div id="edu-info" className="card">
      <form onSubmit={handleSubmit}>
        <label htmlFor="instituteName">Name of School / University</label>
        <input
          type="text"
          name="instituteName"
          value={data.instituteName}
          onChange={(e) => handleChange(e)}
        />
        <label htmlFor="degree">Degree / School Board</label>
        <input
          type="text"
          name="degree"
          value={data.degree}
          onChange={(e) => handleChange(e)}
        />
        <label htmlFor="grade">Grade / Percentage</label>
        <input
          type="text"
          name="grade"
          value={data.grade}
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
              {element.instituteName}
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

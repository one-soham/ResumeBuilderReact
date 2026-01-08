import { useState } from "react";
// import "./cardStyle.css";

export default function skillsInfo({ listView, onSubmitView }) {
  const [data, setData] = useState({
    skillType: "",
    skillNames: "",
  });
  const [editing, setEditing] = useState(null);

  function handleChange(e) {
    const { name, value } = e.target;
    setData((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    const { skillType, skillNames } = data;
    if (!skillType || !skillNames) return;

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
      skillType: "",
      skillNames: "",
    });
  }

  function handleCancel() {
    setData({
      skillType: "",
      skillNames: "",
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
        skillType: "",
        skillNames: "",
      });
      setEditing(null);
    }
  }

  return (
    <div id="skills-info" className="card">
      <form onSubmit={handleSubmit}>
        <label htmlFor="skillType">Type of Skills</label>
        <input
          type="text"
          name="skillType"
          value={data.skillType}
          onChange={(e) => handleChange(e)}
        />
        <label htmlFor="skillNames">Skills</label>
        <input
          type="text"
          name="skillNames"
          value={data.skillNames}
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
              {element.skillType}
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

import "./cardStyle.css";

export default function BuildResume({ clearAll, downloadResume }) {
  return (
    <div className="card">
      <span id="header-span">
        <h2>Build-A-Resume</h2>
        <button onClick={downloadResume}>Download</button>
        <button onClick={clearAll}>Clear All</button>
      </span>
    </div>
  );
}

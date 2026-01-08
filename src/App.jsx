import { useState } from "react";
import BuildResume from "./components/FormStuff/BuildResume";
import GenInfo from "./components/FormStuff/GenInfo";
import EduInfo from "./components/FormStuff/EduInfo";
import ExpInfo from "./components/FormStuff/ExpInfo";
import SkillsInfo from "./components/FormStuff/SkillsInfo";
import UserResume from "./components/ResumeStuff/UserResume";
import html2pdf from "html2pdf.js";
import "./App.css";

function App() {
  const [genInfoView, setGenInfoView] = useState(null);
  const [eduInfoView, setEduInfoView] = useState([]);
  const [expInfoView, setExpInfoView] = useState([]);
  const [skillsInfoView, setSkillsInfoView] = useState([]);

  function clearAll() {
    setGenInfoView(null);
    setEduInfoView([]);
    setExpInfoView([]);
    setSkillsInfoView([]);
  }

  function downloadResume() {
    const element = document.getElementById("user-resume");

    const options = {
      margin: 0,
      filename: "Resume.pdf",
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: {
        scale: 2,
        useCORS: true,
      },
      jsPDF: {
        unit: "in",
        format: "a4",
        orientation: "portrait",
      },
    };

    html2pdf().set(options).from(element).save();
  }

  return (
    <div id="resume-app">
      <div id="user-form">
        <BuildResume downloadResume={downloadResume} clearAll={clearAll} />
        <GenInfo listView={genInfoView} onSubmitView={setGenInfoView} />
        <EduInfo listView={eduInfoView} onSubmitView={setEduInfoView} />
        <ExpInfo listView={expInfoView} onSubmitView={setExpInfoView} />
        <SkillsInfo
          listView={skillsInfoView}
          onSubmitView={setSkillsInfoView}
        />
      </div>
      <UserResume
        general={genInfoView}
        education={eduInfoView}
        experience={expInfoView}
        skills={skillsInfoView}
      />
    </div>
  );
}

export default App;

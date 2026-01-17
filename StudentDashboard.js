import { useState } from "react";
import { calculateRisk, generateGenAIText } from "./genaiLogic";

function StudentDashboard() {
  const [output, setOutput] = useState("");

  const submitData = (e) => {
    e.preventDefault();

    const data = {
      attendance: Number(e.target.attendance.value),
      cgpa: Number(e.target.cgpa.value),
      stress: Number(e.target.stress.value),
      sleep: Number(e.target.sleep.value),
      assignment: e.target.assignment.checked
    };

    const risk = calculateRisk(data);
    const aiText = generateGenAIText(data);

    const record = { ...data, risk };

    let records = JSON.parse(localStorage.getItem("students")) || [];
    records.push(record);
    localStorage.setItem("students", JSON.stringify(records));

    setOutput(`Risk: ${risk}\n${aiText}`);
  };

  return (
    <div>
      <h2>Student Dashboard</h2>
      <form onSubmit={submitData}>
        Attendance: <input name="attendance" /><br />
        CGPA: <input name="cgpa" /><br />
        Stress (1–10): <input name="stress" /><br />
        Sleep Hours: <input name="sleep" /><br />
        Assignment Submitted: <input type="checkbox" name="assignment" /><br />
        <button type="submit">Generate AI Report</button>
      </form>

      <pre>{output}</pre>
    </div>
  );
}
export default StudentDashboard;

import { useState } from "react";
import ClassSelector from "./components/ClassSelector";
import StudentList from "./components/StudentList";
import { getStudentsByClass, generateHomework } from "./api/api";
import StudentHomeworkGrid from "./components/StudentHomeworkGrid";

function App() {
  const [selectedClass, setSelectedClass] = useState("");
  const [students, setStudents] = useState([]);
  const [homeworkData, setHomeworkData] = useState([]);
  const [generating, setGenerating] = useState(false);
  const [classData, setClassData] = useState(null);
  const [generatedMessage, setGeneratedMessage] = useState("");


  const handleClassSelect = async (className) => {
    setSelectedClass(className);

    setStudents([]);
    setClassData(null);
    setHomeworkData([]);
    setGeneratedMessage("");
    if (!className) return;
    const data = await getStudentsByClass(className);
    const classObj = data?.[0] || null;
    setClassData(classObj);
    setStudents(classObj.students);
  };

  const handleGenerate = async () => {
    if (homeworkData.length === 0) return;

    setGenerating(true);

    try {
      const payload = {
        className: selectedClass,
        students: homeworkData,
      };

      const result = await generateHomework(payload);
      setGeneratedMessage(result);
    } catch (err) {
      console.error("Error generating homework:", err);
    } finally {
      setGenerating(false);
    }
  };
  return (
    <div style={{ padding: 20 }}>
      <h2>Homework Generator</h2>
      <ClassSelector onSelect={handleClassSelect} />
      {!selectedClass && (
        <p style={{ marginTop: 20 }}>Please select a class to continue...</p>
      )}
      {classData  && (
        <div style={{ marginTop: 10 }}>
          <p>
            <b>Teacher:</b> {classData.teacher}
          </p>

          <p>
            <b>Date:</b> {new Date().toLocaleDateString()}
          </p>
        </div>
      )}
      {selectedClass && (
        <>
          <StudentHomeworkGrid
            students={students}
            onDataChange={setHomeworkData}
          />

          <button
            onClick={handleGenerate}
            disabled={homeworkData.length === 0 || generating}
          >
            {generating ? "Generating..." : "Generate Homework"}
          </button>
        </>
      )}{" "}
      {generatedMessage && (
        <div style={{ marginTop: 20, padding: 10, border: "1px solid #ccc" }}>
          <h3>Generated Homework Message</h3>
          <pre style={{ whiteSpace: "pre-wrap" }}>{generatedMessage}</pre>
        </div>
      )}
    </div>
  );
}

export default App;

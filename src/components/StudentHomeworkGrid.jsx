import { surahs, duas } from "../constants/Options.js";
import { useState, useEffect } from "react";

export default function StudentHomeworkGrid({ students, onDataChange }) {
  const [homeworkData, setHomeworkData] = useState([]);
  useEffect(() => {
    console.log("Students", students);
    if (!Array.isArray(students) || students.length === 0) return;

    setHomeworkData((prev) => {
      // if already same length, don't reset
      if (prev.length === students.length) return prev;

      return students.map((s) => ({
        name: s.name,
        qaeda: "",
        surah: "",
        duas: "",
        rules: "",
        asmaul: "",
      }));
    });
  }, [students]);
  const handleChange = (index, field, value) => {
    const updated = [...homeworkData];
    updated[index][field] = value;
    setHomeworkData(updated);
    onDataChange(updated);
  };
  return (
    <div style={{ marginTop: 20 }}>
      <h3>Fill the Homework</h3>

      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Name</th>
            <th>Qaida</th>
            <th>Surah</th>
            <th>Duas</th>
            <th>Rules</th>
            <th>Aqeedah</th>
          </tr>
        </thead>

        <tbody>
          {homeworkData.map((s, i) => (
            <tr key={i}>
              <td>{s.name}</td>

              <td>
                <input
                  value={s.qaeda}
                  onChange={(e) => handleChange(i, "qaeda", e.target.value)}
                />
              </td>
              <td>
                <select
                  value={s.surah}
                  onChange={(e) => handleChange(i, "surah", e.target.value)}
                >
                  <option value="">Select Surah</option>
                  {surahs.map((surah, idx) => (
                    <option key={idx} value={surah}>
                      {surah}
                    </option>
                  ))}
                </select>
              </td>
              <td>
                <select
                  value={s.duas}
                  onChange={(e) => handleChange(i, "duas", e.target.value)}
                >
                  <option value="">Select Dua</option>
                  {duas.map((dua, idx) => (
                    <option key={idx} value={dua}>
                      {dua}
                    </option>
                  ))}
                </select>
              </td>
              <td>
                <input
                  value={s.rules}
                  onChange={(e) => handleChange(i, "rules", e.target.value)}
                />
              </td>
              <td>
                <input
                  value={s.asmaul}
                  onChange={(e) => handleChange(i, "asmaul", e.target.value)}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

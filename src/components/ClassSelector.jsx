import { useEffect, useState } from "react";
import { getClasses } from "../api/api";
import StudentHomeworkGrid from "./StudentHomeworkGrid";

export default function ClassSelector({ onSelect }) {
  const [classes, setClasses] = useState([]);

  useEffect(() => {
    getClasses().then(setClasses);
  }, []);

  return (
    <div>
      <label>Select Class: </label>

      <select onChange={(e) => onSelect(e.target.value)}>
        <option value="">-- Choose Class --</option>

        {classes.map((c, i) => (
          <option key={i} value={c}>
            {c}
          </option>
        ))}
      </select>
     
    </div>
  );
}
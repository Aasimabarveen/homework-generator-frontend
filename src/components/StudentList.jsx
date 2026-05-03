export default function StudentList({ students }) {
  return (
    <div style={{ marginTop: 20 }}>
      <h3>Students</h3>

      {students.length === 0 ? (
        <p>No students loaded</p>
      ) : (
        <ul>
          {students.map((s, i) => (
            <li key={i}>{s.name}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
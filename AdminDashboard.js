function AdminDashboard() {
  const students = JSON.parse(localStorage.getItem("students")) || [];

  return (
    <div>
      <h2>Admin Dashboard</h2>
      <table border="1">
        <tr>
          <th>Attendance</th>
          <th>CGPA</th>
          <th>Stress</th>
          <th>Sleep</th>
          <th>Risk</th>
        </tr>

        {students.map((s, i) => (
          <tr key={i}>
            <td>{s.attendance}</td>
            <td>{s.cgpa}</td>
            <td>{s.stress}</td>
            <td>{s.sleep}</td>
            <td>{s.risk}</td>
          </tr>
        ))}
      </table>
    </div>
  );
}
export default AdminDashboard;

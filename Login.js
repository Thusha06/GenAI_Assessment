function Login({ setRole }) {
  return (
    <div style={{ padding: 40 }}>
      <h2>Login</h2>
      <button onClick={() => setRole("student")}>Student Login</button>
      <br /><br />
      <button onClick={() => setRole("admin")}>Admin Login</button>
    </div>
  );
}
export default Login;

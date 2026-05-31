import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <div>
      <h1>Dashboard</h1>

      {user ? (
        <>
          <p>Welcome, {user.username}</p>
          <p>Your role: {user.role}</p>

          {user.role === "Admin" && (
            <p style={{ color: "green" }}>Admin Panel Access Granted</p>
          )}

          {user.role === "Editor" && (
            <p style={{ color: "blue" }}>Editor Tools Available</p>
          )}

          {user.role === "Viewer" && (
            <p style={{ color: "gray" }}>Read-only access</p>
          )}
        </>
      ) : (
        <p>No user logged in</p>
      )}
    </div>
  );
}

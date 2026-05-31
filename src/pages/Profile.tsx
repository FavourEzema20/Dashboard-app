import { useAuth } from "../context/AuthContext";

export default function Profile() {
  const { user } = useAuth();

  return (
    <div>
      <h1>Profile Page</h1>

      {user ? (
        <>
          <p>Username: {user.username}</p>
          <p>Role: {user.role}</p>
        </>
      ) : (
        <p>No user logged in</p>
      )}
    </div>
  );
}

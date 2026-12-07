function RegisteredUsers({ users }) {
  return (
    <div>
      <h1>Registered User</h1>
      {/* <h2>Registered Users Page</h2>
      {users.length === 0 ? (
        <p>No users registered yet.</p>
      ) : (
        <ul>
          {users.map((user) => (
            <li key={user.id}>
              <strong>{user.name}</strong> ({user.email})
            </li>
          ))}
        </ul>
      )} */}
    </div>
  );
}

export default RegisteredUsers;

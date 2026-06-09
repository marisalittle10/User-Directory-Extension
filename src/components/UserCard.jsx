export default function UserCard({ user }) {
  return (
    <li>
      <h2>{user.name}</h2>
      <p>Email: {user.email}</p>
      <p>City: {user.address.city}</p>
      <p>Company: {user.company.name}</p>
    </li>
  );
}
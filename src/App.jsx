import { useEffect, useState } from "react";
import "./App.css";
import SearchBar from "./components/SearchBar";
import UserCard from "./components/UserCard";

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch users.");
        }
        return response.json();
      })
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((error) => {
        setError(error.message);
        setLoading(false);
      });
  }, []);

  // 🔍 Filter users (case-insensitive)
  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return <p>Loading user data...</p>;
  }

  if (error) {
    return (
      <p>
        Unable to retrieve users. Please try again later.
        <br />
        Error: {error}
      </p>
    );
  }

  return (
    <div>
      <h1>User Directory</h1>
      <p>Users loaded from an external API.</p>

      {/* Search */}
      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

      {/* User count */}
      <p>
        Showing: {filteredUsers.length} of {users.length} users
      </p>

      {/* User list */}
      <ul>
        {filteredUsers.map((user) => (
          <UserCard key={user.id} user={user} />
        ))}
      </ul>
    </div>
  );
}

export default App;
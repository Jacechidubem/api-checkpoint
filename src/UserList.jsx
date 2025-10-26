import "../src/App.css";
import React, { useEffect, useState } from "react";
import axios from "axios";
import "./UserList.css";

function UserList() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios
      .get("https://cors-anywhere.herokuapp.com/https://jsonplaceholder.typicode.com/users")
      .then(response => setUsers(response.data))
      .catch(error => console.error("Error fetching users:", error));
  }, []);
 return (
    <div>
      <h1>List of Users</h1>
      <ul>
        {users.map(user => (
          <li key={user.id}>
            <strong>{user.name}</strong> — {user.email} <br />
            📍 {user.address.street}, {user.address.suite}, {user.address.city} <br />
            ☎️ {user.phone}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default UserList;
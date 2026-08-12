import React from "react";
import { Link } from "react-router-dom";

const Users = () => {
  const users = [
    { id: 1, name: "Aniket" },
    { id: 2, name: "Rahul" },
    { id: 3, name: "Priya" },
  ];

  return (
    <div>
      <h2>Users</h2>

      <ul className="users-list">
        {users.map((user) => (
          <li key={user.id}>
            <Link to={`/users/${user.id}`}>
              {user.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Users;
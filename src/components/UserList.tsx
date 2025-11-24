import { iUser } from "@/model/user.model";
import React from "react";

const getUsers = async () => {
  "use cache";
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
  const response = await fetch(`${baseUrl}/api/users`);
  return response.json();
};

const UserList = async () => {
  const users = await getUsers();
  // console.log("users", users);
  return (
    <div>
      <h1>Hello</h1>
      <ul>
        {users.map((user: iUser) => (
          <li key={user.name}>{user.name}</li>
        ))}
      </ul>
    </div>
  );
};

export default UserList;

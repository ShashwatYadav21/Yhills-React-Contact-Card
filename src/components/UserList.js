import React from "react";
import ContactCard from "./ContactCard";

function UserList({ users }) {
  return (
    <div className="card-list">
      {users.map((user, index) => (
        <ContactCard key={index} name={user.name} email={user.email} />
      ))}
    </div>
  );
}

export default UserList;

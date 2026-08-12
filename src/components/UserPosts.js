import React from "react";
import { useParams } from "react-router-dom";

const UserPosts = ({ posts }) => {
  const { userId } = useParams();

  const userPosts = posts.filter(
    (post) => post.author === getUserName(userId)
  );

  function getUserName(id) {
    const users = {
      1: "Aniket",
      2: "Rahul",
      3: "Priya",
    };

    return users[id];
  }

  return (
    <div>
      <h2>User Posts</h2>

      {userPosts.map((post) => (
        <div className="post" key={post.id}>
          <h3>{post.title}</h3>

          <p>{post.content}</p>
        </div>
      ))}
    </div>
  );
};

export default UserPosts;
import React, { useState } from "react";
import { useParams } from "react-router-dom";

const PostDetails = ({ posts, setPosts }) => {
  const { id } = useParams();

  const post = posts.find(
    (post) => post.id.toString() === id
  );

  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(post ? post.title : "");
  const [content, setContent] = useState(
    post ? post.content : ""
  );

  if (!post) {
    return <h2>Post not found</h2>;
  }

  const handleSave = () => {
    const updatedPosts = posts.map((item) => {
      if (item.id.toString() === id) {
        return {
          ...item,
          title: title,
          content: content,
        };
      }

      return item;
    });

    setPosts(updatedPosts);
    setIsEditing(false);
  };

  return (
    <div className="post">
      {!isEditing ? (
        <>
          <h2>{post.title}</h2>

          <p>
            <strong>Author:</strong> {post.author}
          </p>

          <p>{post.content}</p>

          <button
            className="button"
            onClick={() => setIsEditing(true)}
          >
            Edit
          </button>
        </>
      ) : (
        <>
          <input
            id="postTitle"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            id="postContent"
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />

          <button
            className="button"
            onClick={handleSave}
          >
            Save
          </button>
        </>
      )}
    </div>
  );
};

export default PostDetails;
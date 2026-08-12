import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Home = ({ posts, setPosts }) => {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [content, setContent] = useState("");

  const handleReaction = (postId, reactionType) => {
    setPosts(
      posts.map((post) => {
        if (post.id === postId) {
          return {
            ...post,
            reactions: {
              ...post.reactions,
              [reactionType]: post.reactions?.[reactionType] + 1 || 1,
            },
          };
        }

        return post;
      })
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newPost = {
      id: Date.now(),
      title: title,
      author: author,
      content: content,
      reactions: {
        like: 0,
        love: 0,
        laugh: 0,
        wow: 0,
        sad: 0,
      },
    };

    setPosts([...posts, newPost]);

    setTitle("");
    setAuthor("");
    setContent("");
  };

  return (
    <div>
      <h1>GenZ</h1>

      <form onSubmit={handleSubmit}>
        <input
          id="postTitle"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Post Title"
        />

        <select
          id="postAuthor"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
        >
          <option value="">Select Author</option>
          <option value="Aniket">Aniket</option>
          <option value="Rahul">Rahul</option>
          <option value="Priya">Priya</option>
        </select>

        <textarea
          id="postContent"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Post Content"
        />

        <button type="submit">Add Post</button>
      </form>

      <div className="posts-list">
        {posts.map((post) => (
          <div className="post" key={post.id}>
            <h3>{post.title}</h3>

            <p>
              <strong>Author:</strong> {post.author}
            </p>

            <p>{post.content}</p>

            <div>
              <button
                onClick={() => handleReaction(post.id, "like")}
              >
                👍 {post.reactions?.like || 0}
              </button>

              <button
                onClick={() => handleReaction(post.id, "love")}
              >
                ❤️ {post.reactions?.love || 0}
              </button>

              <button
                onClick={() => handleReaction(post.id, "laugh")}
              >
                😂 {post.reactions?.laugh || 0}
              </button>

              <button
                onClick={() => handleReaction(post.id, "wow")}
              >
                😮 {post.reactions?.wow || 0}
              </button>

              <button>
                😢 0
              </button>
            </div>

            <button
              className="button"
              onClick={() => navigate(`/posts/${post.id}`)}
            >
              View Post
            </button>

            <hr />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
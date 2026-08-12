import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Home = ({ posts, setPosts }) => {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [content, setContent] = useState("");

  // 👇 Keep handleReaction here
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

  // 👇 Your handleSubmit should also be here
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

  // 👇 JSX starts here
  return (
    <div>
      {/* your JSX */}
    </div>
  );
};
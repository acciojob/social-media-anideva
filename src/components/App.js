import React, { useState } from "react";
import "./../styles/App.css";


import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Navbar from "./Navbar";
import Home from "./Home";
import Users from "./Users";
import Notifications from "./Notifications";
import PostDetails from "./PostDetails";
import UserPosts from "./UserPosts";

const App = () => {
 const [posts, setPosts] = useState([
  {
    id: 1,
    title: "Welcome to GenZ",
    author: "Aniket",
    content: "This is my first post!",
    reactions: {
      like: 0,
      love: 0,
      laugh: 0,
      wow: 0,
      sad: 0,
    },
  },
//   {
//     id: 2,
//     title: "Learning React",
//     author: "Rahul",
//     content: "React Router is easy when explained properly.",
//     reactions: {
//       like: 0,
//       love: 0,
//       laugh: 0,
//       wow: 0,
//       sad: 0,
//     },
    
//   },
//   {
//   id: 3,
//   title: "Hello from Priya",
//   author: "Priya",
//   content: "This is Priya's post!",
//   reactions: {
//     like: 0,
//     love: 0,
//     laugh: 0,
//     wow: 0,
//     sad: 0,
//   },
// },
]);
  return (
    <div className="App">
      {/* Do not remove the main div */}
<h1>GenZ</h1>

      <BrowserRouter>

        <Navbar />

       <Routes>
  <Route
    path="/"
    element={
      <Home
        posts={posts}
        setPosts={setPosts}
      />
    }
  />

  <Route
    path="/users"
    element={<Users />}
  />

  <Route
    path="/users/:userId"
    element={<UserPosts posts={posts} />}
  />

  <Route
    path="/notifications"
    element={<Notifications />}
  />

  <Route
    path="/posts/:id"
    element={
      <PostDetails
        posts={posts}
        setPosts={setPosts}
      />
    }
  />
</Routes>
      </BrowserRouter>

    </div>
  );
};

export default App;
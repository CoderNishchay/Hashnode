
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Feed from "./pages/Feed";
import PostDetail from "./pages/PostDetail";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import PostEditor from "./pages/PostEditor";
import Tags from "./pages/Tags";
import TagPosts from "./pages/TagPosts";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";

import ProtectedRoute from "./components/layout/ProtectedRoute";
import Navbar from "./components/layout/Navbar";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Feed />} />
        <Route path="/post/:slug" element={<PostDetail />} />

        <Route path="/tags" element={<Tags />} />
        <Route path="/tag/:slug" element={<TagPosts />} />

        <Route path="/profile/:id" element={<Profile />} />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/editor/new" element={<PostEditor />} />
          <Route path="/editor/:id" element={<PostEditor />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;

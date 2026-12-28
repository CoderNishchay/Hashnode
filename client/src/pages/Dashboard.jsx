
import { useEffect, useState } from "react";
import API from "../services/api";

const Dashboard = () => {
  const [posts, setPosts] = useState([]);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await API.get("/posts/my-posts");
        setPosts(response.data.posts || []);
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to load your posts."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  const handleDelete = async (postId) => {
    if (!window.confirm("Are you sure you want to delete this post?")) {
      return;
    }

    try {
      await API.delete(`/posts/${postId}`);
      setPosts((previous) =>
        previous.filter((post) => post._id !== postId)
      );
    } catch (err) {
      alert(err.response?.data?.message || "Unable to delete this post.");
    }
  };

  const formatDate = (date) =>
    date
      ? new Date(date).toLocaleDateString("en-IN", {
          day: "numeric",
          month: "short",
          year: "numeric",
        })
      : "Not available";

  const filteredPosts = posts.filter(
    (post) => filter === "all" || post.status === filter
  );

  if (loading) return <main style={{ padding: "30px" }}>Loading dashboard...</main>;

  return (
    <main style={{ maxWidth: "1000px", margin: "40px auto", padding: "20px" }}>
      <h1>My Dashboard</h1>
      <p>Manage your blog posts and drafts.</p>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <div style={{ display: "flex", gap: "30px", margin: "30px 0" }}>
        <div>
          <h2>{posts.length}</h2>
          <p>Total Posts</p>
        </div>
        <div>
          <h2>{posts.filter((p) => p.status === "published").length}</h2>
          <p>Published</p>
        </div>
        <div>
          <h2>{posts.filter((p) => p.status === "draft").length}</h2>
          <p>Drafts</p>
        </div>
      </div>

      <div style={{ display: "flex", gap: "10px", marginBottom: "25px" }}>
        {["all", "published", "draft"].map((item) => (
          <button
            key={item}
            onClick={() => setFilter(item)}
            style={{
              padding: "10px 18px",
              cursor: "pointer",
              background: filter === item ? "#aa3bff" : "#fff",
              color: filter === item ? "#fff" : "#333",
              border: "1px solid #ccc",
              borderRadius: "6px",
            }}
          >
            {item === "all" ? "All Posts" : item === "published" ? "Published" : "Drafts"}
          </button>
        ))}
      </div>

      {filteredPosts.length === 0 ? (
        <p>No posts found.</p>
      ) : (
        filteredPosts.map((post) => (
          <article
            key={post._id}
            style={{
              border: "1px solid #e5e4e7",
              borderRadius: "8px",
              padding: "20px",
              marginBottom: "15px",
            }}
          >
            <h2>{post.title}</h2>
            <p>Status: <strong>{post.status}</strong></p>
            <p>Last updated: {formatDate(post.updatedAt)}</p>
            <p>{post.tags?.map((tag) => `#${tag} `)}</p>
            <button onClick={() => handleDelete(post._id)}>Delete</button>
          </article>
        ))
      )}
    </main>
  );
};

export default Dashboard;

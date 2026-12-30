
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

const Feed = () => {
  const [posts, setPosts] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await API.get("/posts", {
          params: search.trim() ? { search: search.trim() } : {},
        });

        setPosts(response.data.posts || []);
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to load posts."
        );
      } finally {
        setLoading(false);
      }
    };

    const timeout = setTimeout(fetchPosts, 300);

    return () => clearTimeout(timeout);
  }, [search]);

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <main>
      <section>
        <h1>Discover stories from developers</h1>
        <p>
          Explore ideas, tutorials and experiences shared by developers.
        </p>

        <input
          type="text"
          placeholder="Search posts by title..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </section>

      <section>
        <h2>Latest Posts</h2>

        {loading && <p>Loading posts...</p>}

        {error && <p>{error}</p>}

        {!loading && !error && posts.length === 0 && (
          <p>No published posts found.</p>
        )}

        <div>
          {posts.map((post) => (
            <article key={post._id}>
              {post.coverImage && (
                <img
                  src={post.coverImage}
                  alt={post.title}
                  width="300"
                />
              )}

              <h3>{post.title}</h3>

              <p>
                {post.excerpt ||
                  post.content.substring(0, 150) + "..."}
              </p>

              <p>
                By{" "}
                {post.author?._id ? (
                  <Link to={`/profile/${post.author._id}`}>
                    {post.author.name}
                  </Link>
                ) : (
                  "Unknown Author"
                )}
                {" · "}
                {post.publishedAt
                  ? formatDate(post.publishedAt)
                  : ""}
              </p>

              <div>
                {post.tags?.map((tag) => (
                  <Link
                    key={tag._id}
                    to={`/tag/${tag.slug}`}
                    style={{ marginRight: "10px" }}
                  >
                    #{tag.name}
                  </Link>
                ))}
              </div>

              <Link to={`/post/${post.slug}`}>
                Read Article
              </Link>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
};

export default Feed;


import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";
import "./Feed.css";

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
          params: search.trim()
            ? { search: search.trim() }
            : {},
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

  const formatDate = (date) =>
    new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });

  return (
    <main className="feed-page">
      {/* Hero Section */}
      <section className="feed-hero">
        <div className="hero-label">
          <span className="hero-indicator" />
          THE DEVELOPER COMMUNITY
        </div>

        <h1>
          Ideas worth
          <br />
          <span>building on.</span>
        </h1>

        <p className="hero-description">
          Discover ideas, share knowledge, and explore
          perspectives from developers around the world.
        </p>

        <div className="feed-search">
          <span className="search-icon">⌕</span>
          <input
            type="text"
            placeholder="Search articles, topics and ideas..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search articles"
          />
          <span className="search-shortcut">SEARCH</span>
        </div>

        <div className="hero-bottom">
          <span>WRITE. SHARE. BUILD.</span>
          <Link to="/tags">Explore topics ↗</Link>
        </div>
      </section>

      {/* Article Feed */}
      <section className="feed-content">
        <div className="feed-section-heading">
          <div>
            <span className="section-eyebrow">THE LATEST</span>
            <h2>
              {search.trim() ? "Search results" : "Recent articles"}
            </h2>
            <p>Fresh perspectives from the developer community.</p>
          </div>

          <Link to="/tags" className="all-topics-link">
            Browse topics ↗
          </Link>
        </div>

        {loading && (
          <div className="feed-message">
            <span className="loading-dot" />
            Loading articles...
          </div>
        )}

        {error && (
          <div className="feed-message feed-error">
            {error}
          </div>
        )}

        {!loading && !error && posts.length === 0 && (
          <div className="feed-empty">
            <h3>No articles found</h3>
            <p>
              {search.trim()
                ? "Try another search term."
                : "Be the first to publish something interesting."}
            </p>

            {search.trim() && (
              <button onClick={() => setSearch("")}>
                Clear search
              </button>
            )}
          </div>
        )}

        {!loading && !error && posts.length > 0 && (
          <div className="article-grid">
            {posts.map((post) => (
              <article className="article-card" key={post._id}>
                <Link
                  to={`/post/${post.slug}`}
                  className="article-cover"
                >
                  {post.coverImage ? (
                    <img
                      src={post.coverImage}
                      alt={post.title}
                      loading="lazy"
                    />
                  ) : (
                    <div className="article-cover-placeholder">
                      <span>H.</span>
                    </div>
                  )}
                </Link>

                <div className="article-card-body">
                  <div className="article-tags">
                    {post.tags?.slice(0, 3).map((tag) => (
                      <Link
                        key={tag._id}
                        to={`/tag/${tag.slug}`}
                      >
                        {tag.name}
                      </Link>
                    ))}
                  </div>

                  <h3>
                    <Link to={`/post/${post.slug}`}>
                      {post.title}
                    </Link>
                  </h3>

                  <p className="article-excerpt">
                    {post.excerpt ||
                      post.content.substring(0, 150) + "..."}
                  </p>

                  <div className="article-meta">
                    <div className="article-author">
                      <span className="author-avatar">
                        {post.author?.name?.charAt(0)?.toUpperCase() || "D"}
                      </span>

                      <div>
                        {post.author?._id ? (
                          <Link to={`/profile/${post.author._id}`}>
                            {post.author.name}
                          </Link>
                        ) : (
                          <span>Unknown Author</span>
                        )}

                        <small>
                          {post.publishedAt
                            ? formatDate(post.publishedAt)
                            : ""}
                        </small>
                      </div>
                    </div>

                    <Link
                      to={`/post/${post.slug}`}
                      className="article-read-link"
                      aria-label={`Read ${post.title}`}
                    >
                      ↗
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Get Started Section */}
      <section className="get-started-section">
        <div className="get-started-content">
          <div className="get-started-label">
            <span />
            YOUR NEXT CHAPTER STARTS HERE
          </div>

          <h2>
            Have something
            <br />
            <span>worth sharing?</span>
          </h2>

          <p>
            Turn your ideas into articles. Share what you learn,
            connect with developers, and make your knowledge count.
          </p>

          <div className="get-started-actions">
            <Link to="/register" className="get-started-primary">
              Get started
              <span>↗</span>
            </Link>

            <Link to="/tags" className="get-started-secondary">
              Explore topics
            </Link>
          </div>

          <div className="get-started-note">
            BUILT FOR DEVELOPERS. OPEN TO EVERY IDEA.
          </div>
        </div>

        <div className="get-started-decoration" aria-hidden="true">
          <div className="decoration-circle decoration-circle-one" />
          <div className="decoration-circle decoration-circle-two" />
          <span className="decoration-symbol">&lt;/&gt;</span>
        </div>
      </section>

      {/* Footer */}
      <footer className="feed-footer">
        <span>HASHNODE</span>
        <span>Built for developers, by developers.</span>
      </footer>
    </main>
  );
};

export default Feed;


import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import API from "../services/api";
import "./Topics.css";

const TagPosts = () => {
  const { slug } = useParams();

  const [tag, setTag] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchTagPosts = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await API.get(`/tags/${slug}/posts`);

        setTag(response.data.tag);
        setPosts(response.data.posts || []);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Unable to load articles for this topic."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchTagPosts();
  }, [slug]);

  if (loading) {
    return (
      <main className="topics-page">
        <div className="topics-message">
          <span className="topics-spinner" />
          Loading articles...
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="topics-page">
        <div className="topics-container">
          <div className="topics-message topics-error">{error}</div>
          <Link to="/tags" className="topics-back-link">
            ← Back to topics
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="topics-page">
      <div className="topics-container">
        <section className="tag-detail-hero">
          <Link to="/tags" className="topics-back-link">
            ← Explore all topics
          </Link>

          <div className="topics-eyebrow">
            <span />
            TOPIC COLLECTION
          </div>

          <h1>
            <span>#</span>{tag?.name || "Topic"}
          </h1>

          <p>
            Explore articles, ideas and insights from developers
            writing about {tag?.name || "this topic"}.
          </p>

          <div className="tag-detail-meta">
            <span>{posts.length} ARTICLES</span>
            <span>DEVELOPER COMMUNITY</span>
          </div>
        </section>

        <section className="topics-content">
          <div className="topics-section-heading">
            <div>
              <span className="topics-section-label">TOPIC FEED</span>
              <h2>Latest articles</h2>
              <p>Discover what developers are sharing.</p>
            </div>

            <span className="topics-total">
              {posts.length} RESULTS
            </span>
          </div>

          {posts.length === 0 ? (
            <div className="topics-empty">
              <span className="topics-empty-icon">#</span>
              <h3>No articles yet</h3>
              <p>There are no published articles under this topic.</p>
              <Link to="/tags" className="topics-empty-link">
                Explore other topics ↗
              </Link>
            </div>
          ) : (
            <div className="tag-article-list">
              {posts.map((post) => (
                <article className="tag-article-card" key={post._id}>
                  {post.coverImage && (
                    <Link
                      to={`/post/${post.slug}`}
                      className="tag-article-cover"
                    >
                      <img
                        src={post.coverImage}
                        alt={post.title}
                        loading="lazy"
                      />
                    </Link>
                  )}

                  <div className="tag-article-body">
                    <div className="tag-article-tags">
                      {post.tags?.map((postTag) => (
                        <Link
                          key={postTag._id}
                          to={`/tag/${postTag.slug}`}
                        >
                          #{postTag.name}
                        </Link>
                      ))}
                    </div>

                    <h3>
                      <Link to={`/post/${post.slug}`}>
                        {post.title}
                      </Link>
                    </h3>

                    <p className="tag-article-excerpt">
                      {post.excerpt || "Read this article to explore more."}
                    </p>

                    <div className="tag-article-footer">
                      <div className="tag-article-author">
                        <span>
                          {post.author?.name?.charAt(0)?.toUpperCase() || "D"}
                        </span>

                        {post.author?._id ? (
                          <Link to={`/profile/${post.author._id}`}>
                            {post.author.name}
                          </Link>
                        ) : (
                          <span>Unknown Author</span>
                        )}
                      </div>

                      <Link
                        to={`/post/${post.slug}`}
                        className="tag-article-read"
                      >
                        Read article ↗
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        <footer className="topics-footer">
          <span>HASHNODE / TOPIC FEED</span>
          <span>Built for developers, by developers.</span>
        </footer>
      </div>
    </main>
  );
};

export default TagPosts;

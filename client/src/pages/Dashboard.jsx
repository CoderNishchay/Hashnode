
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";
import "./Dashboard.css";

const Dashboard = () => {
  const [posts, setPosts] = useState([]);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedPostToDelete, setSelectedPostToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");
  const [deleteSuccess, setDeleteSuccess] = useState("");

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const response = await API.get("/posts/mine");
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

  useEffect(() => {
    if (!selectedPostToDelete) return;

    const handleEscape = (event) => {
      if (event.key === "Escape" && !deleting) {
        setSelectedPostToDelete(null);
        setDeleteError("");
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => window.removeEventListener("keydown", handleEscape);
  }, [selectedPostToDelete, deleting]);

  const openDeleteModal = (post) => {
    setDeleteSuccess("");
    setDeleteError("");
    setSelectedPostToDelete(post);
  };

  const closeDeleteModal = () => {
    if (deleting) return;

    setSelectedPostToDelete(null);
    setDeleteError("");
  };

  const handleDelete = async () => {
    if (!selectedPostToDelete || deleting) return;

    try {
      setDeleting(true);
      setDeleteError("");

      await API.delete(`/posts/${selectedPostToDelete._id}`);

      setPosts((previous) =>
        previous.filter(
          (post) => post._id !== selectedPostToDelete._id
        )
      );

      setDeleteSuccess(
        `"${selectedPostToDelete.title}" was deleted successfully.`
      );

      setSelectedPostToDelete(null);
    } catch (err) {
      setDeleteError(
        err.response?.data?.message || "Unable to delete this article."
      );
    } finally {
      setDeleting(false);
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

  const publishedCount = posts.filter(
    (post) => post.status === "published"
  ).length;

  const draftCount = posts.filter(
    (post) => post.status === "draft"
  ).length;

  const filteredPosts = posts.filter(
    (post) => filter === "all" || post.status === filter
  );

  if (loading) {
    return (
      <main className="dashboard-page">
        <div className="dashboard-loading">
          <span className="dashboard-spinner" />
          Loading your workspace...
        </div>
      </main>
    );
  }

  return (
    <main className="dashboard-page">
      <div className="dashboard-container">
        <section className="dashboard-header">
          <div>
            <div className="dashboard-eyebrow">
              <span className="dashboard-indicator" />
              YOUR WORKSPACE
            </div>

            <h1>Dashboard<span>.</span></h1>

            <p>
              Manage your stories, track your publishing activity,
              and keep creating.
            </p>
          </div>

          <Link to="/editor/new" className="dashboard-create">
            <span>+</span> Create new post
          </Link>
        </section>

        {error && (
          <div className="dashboard-error" role="alert">
            {error}
          </div>
        )}

        {deleteSuccess && (
          <div className="dashboard-success" role="status">
            <span>✓</span>
            {deleteSuccess}
            <button
              type="button"
              onClick={() => setDeleteSuccess("")}
              aria-label="Dismiss notification"
            >
              ×
            </button>
          </div>
        )}

        <section className="dashboard-stats">
          <article className="dashboard-stat">
            <div className="stat-top">
              <span>Total posts</span>
              <span className="stat-icon">▤</span>
            </div>
            <strong>{posts.length}</strong>
            <small>All your articles</small>
          </article>

          <article className="dashboard-stat">
            <div className="stat-top">
              <span>Published</span>
              <span className="stat-icon">↗</span>
            </div>
            <strong>{publishedCount}</strong>
            <small>Visible to everyone</small>
          </article>

          <article className="dashboard-stat">
            <div className="stat-top">
              <span>Drafts</span>
              <span className="stat-icon">✎</span>
            </div>
            <strong>{draftCount}</strong>
            <small>Work in progress</small>
          </article>
        </section>

        <section className="dashboard-posts-section">
          <div className="dashboard-section-header">
            <div>
              <span className="dashboard-section-label">
                CONTENT MANAGEMENT
              </span>
              <h2>Your articles</h2>
              <p>View and manage everything you've written.</p>
            </div>

            <span className="dashboard-post-count">
              {filteredPosts.length}{" "}
              {filteredPosts.length === 1 ? "ARTICLE" : "ARTICLES"}
            </span>
          </div>

          <div className="dashboard-toolbar">
            <div className="dashboard-filters">
              {["all", "published", "draft"].map((item) => (
                <button
                  key={item}
                  onClick={() => setFilter(item)}
                  className={`dashboard-filter ${
                    filter === item ? "active" : ""
                  }`}
                  aria-pressed={filter === item}
                >
                  {item === "all"
                    ? "All posts"
                    : item === "published"
                      ? "Published"
                      : "Drafts"}
                  <span>
                    {item === "all"
                      ? posts.length
                      : item === "published"
                        ? publishedCount
                        : draftCount}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {filteredPosts.length === 0 ? (
            <div className="dashboard-empty">
              <div className="dashboard-empty-icon">✎</div>

              <h3>
                {filter === "all"
                  ? "Your workspace is empty"
                  : `No ${filter} posts yet`}
              </h3>

              <p>
                {filter === "all"
                  ? "Start sharing your knowledge by creating your first article."
                  : "Articles in this category will appear here."}
              </p>

              {filter === "all" && (
                <Link to="/editor/new" className="dashboard-create">
                  Create your first post ↗
                </Link>
              )}
            </div>
          ) : (
            <div className="dashboard-post-list">
              {filteredPosts.map((post) => (
                <article className="dashboard-post" key={post._id}>
                  <div className="post-main">
                    <div className="post-title-row">
                      <h3>{post.title}</h3>

                      <span
                        className={`post-status ${
                          post.status === "published"
                            ? "status-published"
                            : "status-draft"
                        }`}
                      >
                        <span />
                        {post.status}
                      </span>
                    </div>

                    <div className="post-details">
                      <span>
                        Updated {formatDate(post.updatedAt)}
                      </span>

                      {post.tags?.length > 0 && (
                        <>
                          <span className="post-detail-separator">·</span>
                          <div className="post-tags">
                            {post.tags.slice(0, 3).map((tag) => (
                              <span key={tag._id}>#{tag.name}</span>
                            ))}
                          </div>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="post-actions">
                    {post.status === "published" && (
                      <Link
                        to={`/post/${post.slug}`}
                        className="post-view"
                      >
                        View ↗
                      </Link>
                    )}

                    <Link
                      to={`/editor/${post._id}`}
                      className="post-edit"
                    >
                      Edit
                    </Link>

                    <button
                      type="button"
                      onClick={() => openDeleteModal(post)}
                      className="post-delete"
                    >
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        <footer className="dashboard-footer">
          <span>HASHNODE WORKSPACE</span>
          <span>Write. Share. Build.</span>
        </footer>
      </div>

      {selectedPostToDelete && (
        <div
          className="delete-modal-overlay"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              closeDeleteModal();
            }
          }}
        >
          <section
            className="delete-modal"
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="delete-modal-title"
            aria-describedby="delete-modal-description"
          >
            <div className="delete-modal-icon">
              <span>!</span>
            </div>

            <div className="delete-modal-content">
              <span className="delete-modal-eyebrow">
                PERMANENT ACTION
              </span>

              <h2 id="delete-modal-title">
                Delete this article?
              </h2>

              <p id="delete-modal-description">
                You're about to permanently delete:
              </p>

              <div className="delete-modal-post-title">
                {selectedPostToDelete.title}
              </div>

              <p className="delete-modal-warning">
                This action cannot be undone. The article will be
                removed from your workspace and public feed.
              </p>

              {deleteError && (
                <div className="delete-modal-error" role="alert">
                  {deleteError}
                </div>
              )}
            </div>

            <div className="delete-modal-actions">
              <button
                type="button"
                className="delete-cancel-button"
                onClick={closeDeleteModal}
                disabled={deleting}
              >
                Cancel
              </button>

              <button
                type="button"
                className="delete-confirm-button"
                onClick={handleDelete}
                disabled={deleting}
              >
                {deleting ? (
                  <>
                    <span className="delete-button-spinner" />
                    Deleting...
                  </>
                ) : (
                  "Delete article"
                )}
              </button>
            </div>
          </section>
        </div>
      )}
    </main>
  );
};

export default Dashboard;

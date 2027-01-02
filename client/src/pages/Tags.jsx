
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";
import "./Topics.css";

const Tags = () => {
  const [tags, setTags] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchTags = async () => {
      try {
        const response = await API.get("/tags");
        setTags(response.data.tags || []);
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to load topics."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchTags();
  }, []);

  const filteredTags = tags.filter((tag) =>
    tag.name.toLowerCase().includes(search.trim().toLowerCase())
  );

  return (
    <main className="topics-page">
      <div className="topics-container">
        <section className="topics-hero">
          <div className="topics-eyebrow">
            <span />
            DISCOVER SOMETHING NEW
          </div>

          <h1>
            Explore <span>topics.</span>
          </h1>

          <p>
            Find your next idea. Explore technologies, discover
            new perspectives, and learn from the developer community.
          </p>

          <div className="topics-search">
            <span className="topics-search-icon">⌕</span>
            <input
              type="search"
              placeholder="Search technologies and topics..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search topics"
            />
            <span className="topics-search-label">SEARCH</span>
          </div>

          <div className="topics-hero-bottom">
            <span>EXPLORE. LEARN. BUILD.</span>
            <span>{tags.length} TOPICS AVAILABLE</span>
          </div>
        </section>

        <section className="topics-content">
          <div className="topics-section-heading">
            <div>
              <span className="topics-section-label">THE COMMUNITY</span>
              <h2>Browse topics</h2>
              <p>Choose an area and discover articles worth reading.</p>
            </div>

            <span className="topics-total">
              {filteredTags.length} RESULTS
            </span>
          </div>

          {loading ? (
            <div className="topics-message">
              <span className="topics-spinner" />
              Loading topics...
            </div>
          ) : error ? (
            <div className="topics-message topics-error">
              {error}
            </div>
          ) : filteredTags.length === 0 ? (
            <div className="topics-empty">
              <span className="topics-empty-icon">#</span>
              <h3>
                {search.trim() ? "No topics found" : "No topics available yet"}
              </h3>
              <p>
                {search.trim()
                  ? "Try searching with another keyword."
                  : "Topics will appear here when articles are published."}
              </p>
              {search.trim() && (
                <button onClick={() => setSearch("")}>
                  Clear search
                </button>
              )}
            </div>
          ) : (
            <div className="topics-grid">
              {filteredTags.map((tag, index) => (
                <Link
                  to={`/tag/${tag.slug}`}
                  className="topic-card"
                  key={tag._id}
                >
                  <div className="topic-card-top">
                    <span className="topic-hash">#</span>
                    <span className="topic-index">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3>{tag.name}</h3>

                  <div className="topic-card-bottom">
                    <span>
                      {tag.postCount}{" "}
                      {tag.postCount === 1 ? "article" : "articles"}
                    </span>
                    <span className="topic-arrow">↗</span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>

        <footer className="topics-footer">
          <span>HASHNODE / EXPLORE</span>
          <span>Built for developers, by developers.</span>
        </footer>
      </div>
    </main>
  );
};

export default Tags;

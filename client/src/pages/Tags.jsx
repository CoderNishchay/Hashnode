
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

const Tags = () => {
  const [tags, setTags] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchTags = async () => {
      try {
        const response = await API.get("/tags");
        setTags(response.data.tags || []);
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to load tags."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchTags();
  }, []);

  if (loading) return <p>Loading tags...</p>;

  if (error) return <p>{error}</p>;

  return (
    <main>
      <h1>Explore Tags</h1>
      <p>Discover articles by your favourite technologies and topics.</p>

      {tags.length === 0 ? (
        <p>No tags available yet.</p>
      ) : (
        <div>
          {tags.map((tag) => (
            <Link
              key={tag._id}
              to={`/tag/${tag.slug}`}
              style={{
                display: "inline-block",
                padding: "12px 18px",
                margin: "8px",
                border: "1px solid #ddd",
                borderRadius: "8px",
                textDecoration: "none",
                color: "inherit",
              }}
            >
              <strong>#{tag.name}</strong>
              <span style={{ marginLeft: "8px" }}>
                ({tag.postCount} posts)
              </span>
            </Link>
          ))}
        </div>
      )}
    </main>
  );
};

export default Tags;


import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import API from "../services/api";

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
            "Unable to load articles for this tag."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchTagPosts();
  }, [slug]);

  if (loading) return <p>Loading articles...</p>;

  if (error) {
    return (
      <main>
        <p>{error}</p>
        <Link to="/tags">Back to Tags</Link>
      </main>
    );
  }

  return (
    <main>
      <Link to="/tags">← Back to Tags</Link>

      <h1>#{tag?.name}</h1>
      <p>{posts.length} published articles</p>

      {posts.length === 0 ? (
        <p>No published articles found for this tag.</p>
      ) : (
        <div>
          {posts.map((post) => (
            <article
              key={post._id}
              style={{
                padding: "16px",
                marginBottom: "16px",
                border: "1px solid #ddd",
                borderRadius: "8px",
              }}
            >
              {post.coverImage && (
                <img
                  src={post.coverImage}
                  alt={post.title}
                  style={{
                    width: "100%",
                    maxHeight: "220px",
                    objectFit: "cover",
                  }}
                />
              )}

              <h2>
                <Link to={`/post/${post.slug}`}>
                  {post.title}
                </Link>
              </h2>

              <p>{post.excerpt}</p>

              <p>
                By{" "}
                {post.author?._id ? (
                  <Link to={`/profile/${post.author._id}`}>
                    {post.author.name}
                  </Link>
                ) : (
                  "Unknown Author"
                )}
              </p>

              <div>
                {post.tags?.map((postTag) => (
                  <Link
                    key={postTag._id}
                    to={`/tag/${postTag.slug}`}
                    style={{ marginRight: "10px" }}
                  >
                    #{postTag.name}
                  </Link>
                ))}
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
};

export default TagPosts;

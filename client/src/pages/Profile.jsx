
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import API from "../services/api";

const Profile = () => {
  const { id } = useParams();

  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await API.get(`/users/${id}`);

        setUser(response.data.user);
        setPosts(response.data.posts || []);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Unable to load this profile."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [id]);

  const formatDate = (date) => {
    if (!date) return "";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  if (loading) return <p>Loading profile...</p>;

  if (error) {
    return (
      <main>
        <p>{error}</p>
        <Link to="/">Back to Home</Link>
      </main>
    );
  }

  if (!user) return <p>User not found.</p>;

  return (
    <main>
      <section>
        {user.profilePicture ? (
          <img
            src={user.profilePicture}
            alt={user.name}
            width="120"
            height="120"
            style={{
              borderRadius: "50%",
              objectFit: "cover",
            }}
          />
        ) : (
          <div
            style={{
              width: "120px",
              height: "120px",
              borderRadius: "50%",
              backgroundColor: "#e5e7eb",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "40px",
              fontWeight: "bold",
            }}
          >
            {user.name?.charAt(0).toUpperCase()}
          </div>
        )}

        <h1>{user.name}</h1>
        <p>@{user.username}</p>

        {user.bio && <p>{user.bio}</p>}

        <p>Member since {formatDate(user.createdAt)}</p>
      </section>

      <section>
        <h2>Published Articles ({posts.length})</h2>

        {posts.length === 0 && (
          <p>This user has not published any articles yet.</p>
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

              <h3>
                <Link to={`/post/${post.slug}`}>
                  {post.title}
                </Link>
              </h3>

              <p>
                {post.excerpt ||
                  post.content?.substring(0, 150) + "..."}
              </p>

              <p>Published: {formatDate(post.publishedAt)}</p>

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

export default Profile;


import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import API from "../services/api";

const PostDetail = () => {
  const { slug } = useParams();

  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPost = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await API.get(`/posts/${slug}`);
        setPost(response.data.post);
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to load this article."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [slug]);

  const formatDate = (date) => {
    if (!date) return "";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  if (loading) return <p>Loading article...</p>;

  if (error) {
    return (
      <main>
        <p>{error}</p>
        <Link to="/">Back to Home</Link>
      </main>
    );
  }

  if (!post) return <p>Article not found.</p>;

  return (
    <main>
      <article>
        <Link to="/">← Back to Feed</Link>

        <header>
          {post.coverImage && (
            <img
              src={post.coverImage}
              alt={post.title}
              style={{
                width: "100%",
                maxHeight: "400px",
                objectFit: "cover",
              }}
            />
          )}

          <h1>{post.title}</h1>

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
            {formatDate(post.publishedAt)}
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
        </header>

        <section>
          <ReactMarkdown
            components={{
              pre({ children }) {
                const codeElement = children?.props;
                const className = codeElement?.className || "";
                const match = /language-(\w+)/.exec(className);
                const code = String(codeElement?.children || "");

                if (match) {
                  return (
                    <SyntaxHighlighter
                      language={match[1]}
                      style={oneDark}
                      PreTag="pre"
                      customStyle={{
                        margin: "16px 0",
                        borderRadius: "8px",
                        textAlign: "left",
                        overflowX: "auto",
                      }}
                    >
                      {code.replace(/\n$/, "")}
                    </SyntaxHighlighter>
                  );
                }

                return <pre>{children}</pre>;
              },
            }}
          >
            {post.content}
          </ReactMarkdown>
        </section>
      </article>
    </main>
  );
};

export default PostDetail;

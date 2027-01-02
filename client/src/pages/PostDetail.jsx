
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import oneDark from "react-syntax-highlighter/dist/esm/styles/prism/one-dark";
import API from "../services/api";
import "./PostDetail.css";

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

  if (loading) {
    return (
      <main className="post-detail-page">
        <div className="post-detail-message">Loading article...</div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="post-detail-page">
        <div className="post-detail-message">
          <h2>Unable to load article</h2>
          <p>{error}</p>
          <Link to="/" className="post-back-link">
            ← Back to feed
          </Link>
        </div>
      </main>
    );
  }

  if (!post) {
    return (
      <main className="post-detail-page">
        <div className="post-detail-message">
          <h2>Article not found</h2>
          <Link to="/" className="post-back-link">
            ← Back to feed
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="post-detail-page">
      <div className="post-detail-container">
        <Link to="/" className="post-back-link">
          <span>←</span> Back to feed
        </Link>

        <article className="post-article">
          <header className="post-header">
            <div className="post-header-label">
              <span />
              DEVELOPER JOURNAL
            </div>

            <h1>{post.title}</h1>

            {post.excerpt && (
              <p className="post-subtitle">{post.excerpt}</p>
            )}

            <div className="post-author-row">
              <div className="post-author-avatar">
                {post.author?.profilePicture ? (
                  <img
                    src={post.author.profilePicture}
                    alt={post.author.name || "Author"}
                  />
                ) : (
                  post.author?.name?.charAt(0)?.toUpperCase() || "D"
                )}
              </div>

              <div className="post-author-info">
                {post.author?._id ? (
                  <Link to={`/profile/${post.author._id}`}>
                    {post.author.name}
                  </Link>
                ) : (
                  <span>Unknown Author</span>
                )}

                <span>{formatDate(post.publishedAt)}</span>
              </div>

              <span className="post-published-label">
                PUBLISHED
              </span>
            </div>

            {post.tags?.length > 0 && (
              <div className="post-tags">
                {post.tags.map((tag) => (
                  <Link
                    key={tag._id}
                    to={`/tag/${tag.slug}`}
                  >
                    #{tag.name}
                  </Link>
                ))}
              </div>
            )}
          </header>

          {post.coverImage && (
            <div className="post-cover">
              <img src={post.coverImage} alt={post.title} />
            </div>
          )}

          <div className="post-reading-layout">
            <div className="post-reading-label">
              <span>ARTICLE</span>
              <span>·</span>
              <span>HASHNODE</span>
            </div>

            <section className="post-content">
              <ReactMarkdown
                components={{
                  pre({ children }) {
                    const codeElement = children?.props;
                    const className = codeElement?.className || "";
                    const match = /language-(\w+)/.exec(className);
                    const code = String(codeElement?.children || "");

                    if (match) {
                      return (
                        <div className="post-code-block">
                          <div className="post-code-header">
                            <span />
                            <span />
                            <span />
                            <small>{match[1]}</small>
                          </div>

                          <SyntaxHighlighter
                            language={match[1]}
                            style={oneDark}
                            PreTag="pre"
                            customStyle={{
                              margin: 0,
                              padding: "22px",
                              borderRadius: "0 0 9px 9px",
                              background: "#0d0d0d",
                              textAlign: "left",
                              overflowX: "auto",
                              fontSize: "13px",
                              lineHeight: "1.8",
                            }}
                          >
                            {code.replace(/\n$/, "")}
                          </SyntaxHighlighter>
                        </div>
                      );
                    }

                    return <pre>{children}</pre>;
                  },

                  a({ href, children }) {
                    const isExternal = href?.startsWith("http");

                    return (
                      <a
                        href={href}
                        target={isExternal ? "_blank" : undefined}
                        rel={
                          isExternal
                            ? "noopener noreferrer"
                            : undefined
                        }
                      >
                        {children}
                      </a>
                    );
                  },
                }}
              >
                {post.content}
              </ReactMarkdown>
            </section>
          </div>

          <footer className="post-bottom">
            <div className="post-bottom-divider" />

            <p>Thanks for reading.</p>

            <Link to="/" className="post-bottom-link">
              Explore more articles ↗
            </Link>

            {post.author?._id && (
              <div className="post-author-card">
                <div className="post-author-avatar">
                  {post.author?.profilePicture ? (
                    <img
                      src={post.author.profilePicture}
                      alt={post.author.name || "Author"}
                    />
                  ) : (
                    post.author?.name?.charAt(0)?.toUpperCase() || "D"
                  )}
                </div>

                <div>
                  <span>WRITTEN BY</span>
                  <Link to={`/profile/${post.author._id}`}>
                    {post.author.name}
                  </Link>
                </div>
              </div>
            )}
          </footer>
        </article>
      </div>
    </main>
  );
};

export default PostDetail;

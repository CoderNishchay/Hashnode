
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import API from "../services/api";
import "./PostEditor.css";

const PostEditor = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = Boolean(id);

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [coverImage, setCoverImage] = useState("");
  const [tags, setTags] = useState("");
  const [loading, setLoading] = useState(isEditing);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isEditing) return;

    const fetchPost = async () => {
      try {
        const response = await API.get("/posts/my-posts");

        const existingPost = response.data.posts?.find(
          (post) => post._id === id
        );

        if (!existingPost) {
          setError("Post not found or you don't have permission to edit it.");
          return;
        }

        setTitle(existingPost.title || "");
        setContent(existingPost.content || "");
        setCoverImage(existingPost.coverImage || "");

        // Convert Tag objects into comma-separated tag names
        setTags(
          existingPost.tags?.map((tag) => tag.name).join(", ") || ""
        );
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to load this post."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [id, isEditing]);

  const handleSave = async (status) => {
    setError("");

    if (!title.trim() || !content.trim()) {
      setError("Please enter both a title and post content.");
      return;
    }

    const postData = {
      title: title.trim(),
      content,
      coverImage: coverImage.trim(),
      tags: tags
        .split(",")
        .map((tag) => tag.trim().toLowerCase())
        .filter(Boolean),
      status,
    };

    try {
      setSaving(true);

      if (isEditing) {
        await API.put(`/posts/${id}`, postData);
      } else {
        await API.post("/posts", postData);
      }

      navigate("/dashboard");
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to save your post."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p>Loading post editor...</p>;

  return (
    <main className="post-editor">
      <div className="editor-heading">
        <div>
          <h1>{isEditing ? "Edit Post" : "Create a Post"}</h1>
          <p>Write, preview and publish your article.</p>
        </div>

        <Link to="/dashboard" className="editor-back-link">
          Back to Dashboard
        </Link>
      </div>

      {error && <p className="editor-error">{error}</p>}

      <div className="editor-fields">
        <label htmlFor="post-title">Post Title</label>
        <input
          id="post-title"
          type="text"
          placeholder="Enter your post title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          maxLength={120}
        />

        <label htmlFor="post-cover">Cover Image URL</label>
        <input
          id="post-cover"
          type="url"
          placeholder="https://example.com/image.jpg"
          value={coverImage}
          onChange={(e) => setCoverImage(e.target.value)}
        />

        <label htmlFor="post-tags">Tags</label>
        <input
          id="post-tags"
          type="text"
          placeholder="javascript, react, web-development"
          value={tags}
          onChange={(e) => setTags(e.target.value)}
        />
        <small>Separate tags with commas.</small>
      </div>

      <div className="editor-workspace">
        <section className="editor-panel">
          <h2>Markdown Editor</h2>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder={"# Start writing...\n\nWrite your post using Markdown.\n\n```javascript\nconsole.log('Hello Hashnode!');\n```"}
            aria-label="Markdown post content"
          />
        </section>

        <section className="preview-panel">
          <h2>Live Preview</h2>

          {content.trim() ? (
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
              {content}
            </ReactMarkdown>
          ) : (
            <p className="preview-placeholder">
              Your Markdown preview will appear here...
            </p>
          )}
        </section>
      </div>

      <div className="editor-actions">
        <button
          type="button"
          onClick={() => handleSave("draft")}
          disabled={saving}
          className="draft-button"
        >
          {saving ? "Saving..." : "Save as Draft"}
        </button>

        <button
          type="button"
          onClick={() => handleSave("published")}
          disabled={saving}
          className="publish-button"
        >
          {saving ? "Saving..." : "Publish Post"}
        </button>
      </div>
    </main>
  );
};

export default PostEditor;

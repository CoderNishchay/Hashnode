
import { useEffect, useState } from "react";
import API from "../services/api";
import useAuth from "../hooks/useAuth";
import "./Settings.css";

const Settings = () => {
  const { user, updateUser } = useAuth();

  const [formData, setFormData] = useState({
    name: "",
    bio: "",
    profilePicture: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || "",
        bio: user.bio || "",
        profilePicture: user.profilePicture || "",
      });
    }
  }, [user]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setError("");
    setSuccess("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError("");
      setSuccess("");

      const response = await API.put("/users/me", {
        name: formData.name,
        bio: formData.bio,
        profilePicture: formData.profilePicture,
      });

      updateUser(response.data.user);
      setSuccess("Your profile has been updated successfully.");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to update your profile."
      );
    } finally {
      setLoading(false);
    }
  };

  const avatarLetter = formData.name?.trim()?.charAt(0)?.toUpperCase() || "H";

  return (
    <main className="settings-page">
      <div className="settings-container">
        <header className="settings-header">
          <div className="settings-eyebrow">
            <span />
            ACCOUNT
          </div>

          <h1>Settings<span>.</span></h1>

          <p>Manage your profile and how others see you on Hashnode.</p>
        </header>

        <div className="settings-layout">
          <aside className="settings-sidebar">
            <div className="settings-nav-item active">
              <span>◎</span>
              Profile
            </div>
            <p>PERSONAL INFORMATION</p>
            <span className="settings-sidebar-note">
              Customize your public developer profile.
            </span>
          </aside>

          <section className="settings-content">
            <div className="settings-section-heading">
              <div>
                <h2>Public profile</h2>
                <p>
                  This information may be visible to other Hashnode users.
                </p>
              </div>
            </div>

            <div className="settings-avatar-section">
              <div className="settings-avatar">
                {formData.profilePicture ? (
                  <img
                    src={formData.profilePicture}
                    alt="Profile preview"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                ) : (
                  avatarLetter
                )}
              </div>

              <div className="settings-avatar-info">
                <strong>Profile picture</strong>
                <span>
                  Add an image URL below to customize your avatar.
                </span>
              </div>
            </div>

            <form className="settings-form" onSubmit={handleSubmit}>
              <div className="settings-field">
                <label htmlFor="name">Full name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                />
                <small>Your name will appear on your public profile.</small>
              </div>

              <div className="settings-field">
                <label htmlFor="bio">About you</label>
                <textarea
                  id="bio"
                  name="bio"
                  value={formData.bio}
                  onChange={handleChange}
                  placeholder="Tell the community a little about yourself..."
                  rows="5"
                  maxLength="300"
                />
                <div className="settings-field-bottom">
                  <small>Share your interests, skills and experience.</small>
                  <small>{formData.bio.length}/300</small>
                </div>
              </div>

              <div className="settings-field">
                <label htmlFor="profilePicture">Profile picture URL</label>
                <input
                  type="url"
                  id="profilePicture"
                  name="profilePicture"
                  value={formData.profilePicture}
                  onChange={handleChange}
                  placeholder="https://example.com/profile.jpg"
                />
                <small>Use a publicly accessible image URL.</small>
              </div>

              {error && (
                <div className="settings-message settings-error" role="alert">
                  {error}
                </div>
              )}

              {success && (
                <div className="settings-message settings-success" role="status">
                  {success}
                </div>
              )}

              <div className="settings-form-footer">
                <span>Changes will update your public profile.</span>

                <button type="submit" disabled={loading}>
                  {loading ? "Saving changes..." : "Save changes"}
                  {!loading && <span>↗</span>}
                </button>
              </div>
            </form>
          </section>
        </div>

        <footer className="settings-footer">
          <span>HASHNODE ACCOUNT</span>
          <span>Manage your developer identity.</span>
        </footer>
      </div>
    </main>
  );
};

export default Settings;

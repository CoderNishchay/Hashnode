
import { useEffect, useState } from "react";
import API from "../services/api";
import useAuth from "../hooks/useAuth";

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

  // Load existing profile information
  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || "",
        bio: user.bio || "",
        profilePicture: user.profilePicture || "",
      });
    }
  }, [user]);

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setError("");
    setSuccess("");
  };

  // Save profile changes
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

      setSuccess("Profile updated successfully!");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to update your profile."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main>
      <h1>Profile Settings</h1>
      <p>Update your personal information.</p>

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="name">Full Name</label>
          <br />
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your name"
            required
          />
        </div>

        <br />

        <div>
          <label htmlFor="bio">Bio</label>
          <br />
          <textarea
            id="bio"
            name="bio"
            value={formData.bio}
            onChange={handleChange}
            placeholder="Write something about yourself"
            rows="4"
          />
        </div>

        <br />

        <div>
          <label htmlFor="profilePicture">
            Profile Picture URL
          </label>
          <br />
          <input
            type="url"
            id="profilePicture"
            name="profilePicture"
            value={formData.profilePicture}
            onChange={handleChange}
            placeholder="https://example.com/image.jpg"
          />
        </div>

        <br />

        {error && <p style={{ color: "red" }}>{error}</p>}

        {success && (
          <p style={{ color: "green" }}>{success}</p>
        )}

        <button type="submit" disabled={loading}>
          {loading ? "Saving..." : "Save Changes"}
        </button>
      </form>
    </main>
  );
};

export default Settings;

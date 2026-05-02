import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Profile.css";

export default function Profile() {
  const [isEdit, setIsEdit] = useState(false);
  const [profile, setProfile] = useState({
    name: "",
    dob: "",
    phoneNumber: "",
    email: "",
  });

  const navigate = useNavigate();

  // Load profile
  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser) {
      setProfile(storedUser);
    } else {
      navigate("/");
    }
  }, [navigate]);

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  // Save
  const handleSave = () => {
    localStorage.setItem("user", JSON.stringify(profile));
    alert("Profile updated successfully ✅");
    setIsEdit(false);
  };

  // Delete
  const handleDelete = () => {
    if (!window.confirm("Are you sure you want to delete account?")) return;

    localStorage.removeItem("user");
    localStorage.removeItem("isLoggedIn");

    alert("Account deleted ❌");
    navigate("/");
  };

  return (
    <div className="profile-container">
      <h2>My Profile</h2>

      {/* NAME */}
      <div className="profile-field">
        <label>Name</label>
        {isEdit ? (
          <input name="name" value={profile.name} onChange={handleChange} />
        ) : (
          <p>{profile.name}</p>
        )}
      </div>

      {/* EMAIL */}
      <div className="profile-field">
        <label>Email</label>
        <p>{profile.email}</p>
      </div>

      {/* PHONE */}
      <div className="profile-field">
        <label>Phone</label>
        {isEdit ? (
          <input
            name="phoneNumber"
            maxLength="10"
            value={profile.phoneNumber}
            onChange={(e) =>
              setProfile({
                ...profile,
                phoneNumber: e.target.value.replace(/[^0-9]/g, ""),
              })
            }
          />
        ) : (
          <p>{profile.phoneNumber}</p>
        )}
      </div>

      {/* DOB */}
      <div className="profile-field">
        <label>DOB</label>
        {isEdit ? (
          <input
            type="date"
            name="dob"
            value={profile.dob}
            onChange={handleChange}
          />
        ) : (
          <p>{profile.dob}</p>
        )}
      </div>

      {/* BUTTONS */}
      {isEdit ? (
        <>
          <button onClick={handleSave}>Save</button>
          <button onClick={() => setIsEdit(false)}>Cancel</button>
        </>
      ) : (
        <>
          <button onClick={() => setIsEdit(true)}>Edit</button>

          {/* IMPORTANT: add className="del" */}
          <button onClick={handleDelete} className="del">
            Delete Account
          </button>
        </>
      )}
    </div>
  );
}
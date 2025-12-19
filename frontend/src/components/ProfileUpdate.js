import React, { useEffect, useState } from "react";
import axios from "../api";
import { useParams, useNavigate } from "react-router-dom";

export default function ProfileUpdate() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [profile, setProfile] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: ""
  });

  useEffect(() => {
    axios.get(`/profiles/${id}`)
      .then(res => setProfile(res.data))
      .catch(err => console.error(err));
  }, [id]);

  const handleChange = (e) => {
    setProfile({...profile, [e.target.name]: e.target.value});
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.put(`/profiles/${id}`, profile)
      .then(() => navigate("/profiles"))
      .catch(err => console.error(err));
  };

  return (
    <div>
      <h2>Update Profile</h2>
      <form onSubmit={handleSubmit}>
        <input name="firstName" value={profile.firstName} onChange={handleChange} required/>
        <input name="lastName" value={profile.lastName} onChange={handleChange} required/>
        <input name="email" value={profile.email} onChange={handleChange} required/>
        <input name="phone" value={profile.phone} onChange={handleChange} required/>
        <button type="submit">Update</button>
      </form>
    </div>
  );
}

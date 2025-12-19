import React, { useState } from "react";
import axios from "../api";
import { useNavigate } from "react-router-dom";

export default function ProfileCreate() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [image, setImage] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("firstName", firstName);
    formData.append("lastName", lastName);
    formData.append("email", email);
    formData.append("phone", phone);
    if(image) formData.append("image", image);

    axios.post("/profiles", formData)
      .then(() => navigate("/profiles"))
      .catch(err => console.error(err));
  };

  return (
    <div>
      <h2>Create Profile</h2>
      <form onSubmit={handleSubmit}>
        <input placeholder="First Name" onChange={e => setFirstName(e.target.value)} required/>
        <input placeholder="Last Name" onChange={e => setLastName(e.target.value)} required/>
        <input placeholder="Email" type="email" onChange={e => setEmail(e.target.value)} required/>
        <input placeholder="Phone" onChange={e => setPhone(e.target.value)} required/>
        <input type="file" onChange={e => setImage(e.target.files[0])}/>
        <button type="submit">Create</button>
      </form>
    </div>
  );
}

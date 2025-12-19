import React, { useEffect, useState } from "react";
import axios from "../api";
import { Link } from "react-router-dom";

export default function ProfileList() {
  const [profiles, setProfiles] = useState([]);

  useEffect(() => {
    axios.get("/profiles")
      .then(res => setProfiles(res.data))
      .catch(err => console.error(err));
  }, []);

  const handleDelete = (id) => {
    if(window.confirm("Are you sure to delete?")) {
      axios.delete(`/profiles/${id}`)
        .then(() => setProfiles(profiles.filter(p => p.id !== id)))
        .catch(err => console.error(err));
    }
  };

  return (
    <div>
      <h2>Profiles</h2>
      <Link to="/create">Create Profile</Link>
      <table border="1" style={{ marginTop: 20 }}>
        <thead>
          <tr>
            <th>ID</th><th>Name</th><th>Email</th><th>Phone</th><th>Image</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {profiles.map(p => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.firstName} {p.lastName}</td>
              <td>{p.email}</td>
              <td>{p.phone}</td>
              <td>
                {p.imagePath && (
                  <img src={`http://localhost:8080/files/${p.imagePath}`} width="100" alt="profile"/>
                )}
              </td>
              <td>
                <Link to={`/update/${p.id}`}>Edit</Link> | 
                <button onClick={() => handleDelete(p.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

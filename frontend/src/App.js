import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Login from "./components/Login";
import Register from "./components/Register";
import ProfileList from "./components/ProfileList";
import ProfileCreate from "./components/ProfileCreate";
import ProfileUpdate from "./components/ProfileUpdate";

export default function App() {
  return (
    <BrowserRouter>
      <nav style={{ padding: 10, background: "#f3f3f3" }}>
        <Link to="/profiles">Profiles</Link> |{" "}
        <Link to="/create">Create Profile</Link> |{" "}
        <Link to="/login">Login</Link> |{" "}
        <Link to="/register">Register</Link>
      </nav>

      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/profiles" element={<ProfileList />} />
        <Route path="/create" element={<ProfileCreate />} />
        <Route path="/update/:id" element={<ProfileUpdate />} />
      </Routes>
    </BrowserRouter>
  );
}

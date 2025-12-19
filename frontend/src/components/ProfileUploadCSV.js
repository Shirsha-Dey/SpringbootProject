import React, { useState } from "react";
import axios from "../api";

export default function ProfileUploadCSV() {
  const [file, setFile] = useState(null);

  const handleUpload = (e) => {
    e.preventDefault();
    if(!file) return alert("Select a CSV file");
    const formData = new FormData();
    formData.append("file", file);

    axios.post("/profiles/upload-csv", formData)
      .then(() => alert("CSV Uploaded"))
      .catch(err => console.error(err));
  };

  return (
    <div>
      <h2>Upload CSV</h2>
      <input type="file" accept=".csv" onChange={e => setFile(e.target.files[0])}/>
      <button onClick={handleUpload}>Upload</button>
    </div>
  );
}

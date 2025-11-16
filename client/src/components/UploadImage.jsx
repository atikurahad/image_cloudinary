import axios from "axios";
import { useState } from "react";

const UploadImage = () => {
  const [file, setFile] = useState(null);
  const [imageUrl, setImageUrl] = useState("");

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file) {
      alert("Please select a file to upload");
      return;
    }

    const formData = new FormData();
    formData.append("image", file);

    try {
      const res = await axios.post("http://localhost:5000/upload", formData);
      if (res.status === 201) {
        alert("File upload successfully");
        setImageUrl(res.data.imageUrl);
      }
      console.log("File uploaded successfully:", res.data);
    } catch (error) {
      console.error("Error uploading file:", error);
    }
  };

  return (
    <div>
      <h3>Upload Image</h3>
      <div>
        <input type="file" onChange={handleFileChange} />
        <button onClick={handleUpload}>Upload</button>
      </div>

      <div>
        {imageUrl ? <img width={500} height={500} src={imageUrl} alt="imageurl" /> : "No image found"}
      </div>
    </div>
  );
};

export default UploadImage;

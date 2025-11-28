import React, { useEffect, useState } from "react";

const STORAGE_KEY = "profileImageDataUrl";

function ProfileImageUploader() {
  const [preview, setPreview] = useState(null);

  // Load saved image from localStorage on first render
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      setPreview(saved);
    }
  }, []);

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Only allow images
    if (!file.type.startsWith("image/")) {
      alert("Please select an image file.");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      const dataUrl = reader.result;
      setPreview(dataUrl);
      localStorage.setItem(STORAGE_KEY, dataUrl);
    };
    reader.readAsDataURL(file);
  };

  const handleRemove = () => {
    setPreview(null);
    localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <div className="uploader">
      <label className="upload-label">
        <span className="upload-button">Choose Profile Picture</span>
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="file-input"
        />
      </label>

      {preview ? (
        <div className="preview-wrapper">
          <img src={preview} alt="Profile preview" className="preview-image" />
          <div className="preview-actions">
            <button
              type="button"
              className="change-button"
              onClick={() =>
                document.querySelector(".file-input")?.click()
              }
            >
              Change Image
            </button>
            <button
              type="button"
              className="remove-button"
              onClick={handleRemove}
            >
              Remove
            </button>
          </div>
        </div>
      ) : (
        <p className="placeholder-text">
          No image selected. Choose an image to see the preview.
        </p>
      )}
    </div>
  );
}

export default ProfileImageUploader;

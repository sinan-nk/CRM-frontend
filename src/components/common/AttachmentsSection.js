import React, { useState, useRef, useEffect } from "react";
import { ChevronDown, ChevronRight, X } from "lucide-react";
import { Button } from "react-bootstrap";

const API_URL = process.env.REACT_APP_API_URL;

const AttachmentsSection = ({ modelType = "ticket", recordId }) => {
  const [isOpen, setIsOpen] = useState(true);
  const [attachments, setAttachments] = useState([]);
  const fileInputRef = useRef(null);

  // 📌 Fetch attachments on mount
  useEffect(() => {
    if (recordId) {
      fetch(`${API_URL}/api/attachments/${modelType}/${recordId}`)
        .then((res) => res.json())
        .then((data) => {
          if (Array.isArray(data)) {
            setAttachments(data);
          } else {
            console.error("Unexpected API response:", data);
            setAttachments([]);
          }
        })
        .catch((err) => console.error("Error fetching attachments:", err));
    }
  }, [modelType, recordId]);

  // 📌 Handle file upload
  const handleAttachment = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);
    formData.append("modelType", modelType);
    formData.append("recordId", recordId);

    try {
      const res = await fetch(`${API_URL}/api/attachments`, {
        method: "POST",
        body: formData,
      });

      if (!res.ok) throw new Error("Upload failed");
      const newAttachment = await res.json();

      setAttachments((prev) => [...prev, newAttachment]);
    } catch (error) {
      console.error("Error uploading file:", error);
    }

    e.target.value = ""; // reset input
  };

  // 📌 Handle delete
  const handleRemoveAttachment = async (id) => {
    try {
      const res = await fetch(`${API_URL}/api/attachments/${id}`, {
        method: "DELETE",
      });

      if (!res.ok) throw new Error("Delete failed");
      setAttachments((prev) => prev.filter((att) => att._id !== id));
    } catch (error) {
      console.error("Error deleting file:", error);
    }
  };

  return (
    <div>
      {/* Hidden file input */}
      <input
        type="file"
        ref={fileInputRef}
        className="d-none"
        onChange={handleAttachment}
      />

      {/* Header */}
      <div
        className="d-flex align-items-center"
        style={{ cursor: "pointer" }}
        onClick={() => setIsOpen((prev) => !prev)}>
        {isOpen ? (
          <ChevronDown className="me-2 small" />
        ) : (
          <ChevronRight className="me-2 small" />
        )}
        <strong>Attachments</strong>

        <span
          className="ms-auto text-primary fw-semibold"
          onClick={(e) => {
            e.stopPropagation();
            fileInputRef.current?.click();
          }}>
          + Add
        </span>
      </div>

      {/* Expanded Section */}
      {isOpen && (
        <div className="mt-2">
          {attachments.length > 0 ? (
            <ul className="list-unstyled small">
              {attachments.map((file) => {
                const fileURL = `${API_URL}/${file.filePath}`;

                return (
                  <li
                    key={file._id}
                    className="d-flex justify-content-between align-items-center border rounded bg-light p-2 mb-2">
                    <span
                      className="text-truncate text-primary"
                      style={{ maxWidth: "75%", cursor: "pointer" }}
                      onClick={() => window.open(fileURL, "_blank")}>
                      📎 {file.fileName || "Unnamed File"}
                    </span>

                    <X
                      className="text-dark"
                      style={{ cursor: "pointer" }}
                      onClick={() => handleRemoveAttachment(file._id)}
                    />
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="text-muted small">
              See the files attached to your activities or uploaded to this
              record.
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default AttachmentsSection;

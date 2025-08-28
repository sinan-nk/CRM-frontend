import React, { useState, useRef } from "react";
import { Modal, Button, Form, Row, Col } from "react-bootstrap";
import {
  Paperclip,
  Link as LinkIcon,
  Image as ImageIcon,
  EmojiSmile,
  Trash,
} from "react-bootstrap-icons";

const EmailModal = ({ show, handleClose, onSave,moduleType,moduleId }) => {
  const [formData, setFormData] = useState({
    recipients: "",
    subject: "",
    body: "",
    attachments: [],
  });

  const fileInputRef = useRef(null);
  const imageInputRef = useRef(null);

  // Generic change handler for text inputs
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSend = () => {
    if (onSave) onSave(formData,moduleType,moduleId,); // ✅ send everything together
    handleClose();
    handleClear();
  };

  const handleAttachment = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData((prev) => ({
        ...prev,
        attachments: [...prev.attachments, file],
      }));
    }
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData((prev) => ({
        ...prev,
        attachments: [...prev.attachments, file],
      }));
    }
  };

  const handleInsertLink = () => {
    const url = prompt("Enter a URL:");
    if (url) {
      setFormData((prev) => ({ ...prev, body: prev.body + ` [Link](${url})` }));
    }
  };

  const handleEmoji = () => {
    const emoji = prompt("Enter an emoji (or copy/paste):");
    if (emoji) {
      setFormData((prev) => ({ ...prev, body: prev.body + emoji }));
    }
  };

  const handleClear = () => {
    setFormData({
      recipients: "",
      subject: "",
      body: "",
      attachments: [],
    });
  };

  const handleRemoveAttachment = (index) => {
    setFormData((prev) => ({
      ...prev,
      attachments: prev.attachments.filter((_, i) => i !== index),
    }));
  };

  return (
    <Modal
      show={show}
      onHide={handleClose}
      centered
      size="lg"
      dialogClassName="compose-modal"
      backdrop="static"
    >
      <Modal.Header
        closeButton
        style={{ backgroundColor: "#007bff", color: "white" }}
      >
        <Modal.Title className="fs-6">New Email</Modal.Title>
      </Modal.Header>

      <Modal.Body className="px-4">
        <Form>
          <Form.Group className="mb-2" controlId="emailRecipients">
            <Row>
              <Col>
                <Form.Control
                  type="text"
                  name="recipients"
                  placeholder="Recipients"
                  value={formData.recipients}
                  onChange={handleChange}
                />
              </Col>
              <Col
                xs="auto"
                className="d-flex align-items-center text-secondary"
              >
                Cc Bcc
              </Col>
            </Row>
          </Form.Group>

          <Form.Group className="mb-2" controlId="emailSubject">
            <Form.Control
              type="text"
              name="subject"
              placeholder="Subject"
              value={formData.subject}
              onChange={handleChange}
            />
          </Form.Group>

          <Form.Group controlId="emailBody">
            <Form.Control
              as="textarea"
              rows={10}
              name="body"
              placeholder="Body Text"
              style={{ resize: "none" }}
              value={formData.body}
              onChange={handleChange}
            />
          </Form.Group>
        </Form>
      </Modal.Body>

      <Modal.Footer className="d-flex justify-content-between px-4 py-3">
        {/* Hidden file/image inputs */}
        <input
          type="file"
          ref={fileInputRef}
          className="d-none"
          onChange={handleAttachment}
        />
        <input
          type="file"
          accept="image/*"
          ref={imageInputRef}
          className="d-none"
          onChange={handleImageUpload}
        />

        {/* Left Side */}
        <div className="d-flex gap-2 flex-wrap">
          <Button size="sm" variant="primary" onClick={handleSend}>
            Send
          </Button>

          <Button
            variant="light"
            size="sm"
            onClick={() => fileInputRef.current.click()}
          >
            <Paperclip />
          </Button>
          <Button variant="light" size="sm" onClick={handleInsertLink}>
            <LinkIcon />
          </Button>
          <Button variant="light" size="sm" onClick={handleEmoji}>
            <EmojiSmile />
          </Button>
          <Button
            variant="light"
            size="sm"
            onClick={() => imageInputRef.current.click()}
          >
            <ImageIcon />
          </Button>

          {formData.attachments.length > 0 && (
            <div className="mt-2 w-100">
              <strong>Attachments:</strong>
              <ul className="list-unstyled">
                {formData.attachments.map((file, index) => (
                  <li
                    key={index}
                    className="d-flex justify-content-between align-items-center border rounded bg-light p-2 mb-2"
                  >
                    <span className="text-truncate" style={{ maxWidth: "75%" }}>
                      📎 {file.name}
                    </span>
                    <Button
                      variant="outline-danger"
                      size="sm"
                      onClick={() => handleRemoveAttachment(index)}
                    >
                      Remove
                    </Button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Right Side */}
        <div className="d-flex gap-2">
          <Button variant="light" size="sm" onClick={handleClear}>
            <Trash />
          </Button>
        </div>
      </Modal.Footer>
    </Modal>
  );
};

export default EmailModal;

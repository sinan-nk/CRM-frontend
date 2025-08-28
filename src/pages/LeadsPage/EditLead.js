import React, { useState, useEffect } from "react";
import { Modal, Form, Button, Row, InputGroup } from "react-bootstrap";
import { EnvelopeFill } from "react-bootstrap-icons";
import "../../styles/Leadstyles/Leadpage.css";
const EditLead = ({ show, handleClose, initialData ,onSave}) => {
  const [formData, setFormData] = useState({
    email: "",
    firstName: "",
    lastName: "",
    phone: "",
    jobTitle: "",
    contactOwner: "",
    leadStatus: "",
    countryCode: "+91",
  });

  // Pre-fill form with lead data
  useEffect(() => {
    if (initialData) {
      setFormData({ ...initialData });
    }
  }, [initialData]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
  try {
    if (onSave) {
      await onSave(formData); // Pass updated data back to parent
    }
    handleClose(); // Close the modal after saving
  } catch (error) {
    console.error("Error in save handler:", error);
  }
};

  return (
    <Modal
      show={show}
      onHide={handleClose}
      backdrop="static"
      dialogClassName="edit-lead-right-modal"
      className="custom-modal"
    >
      <Modal.Header closeButton>
        <Modal.Title>Edit Lead</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <Form>
          <Form.Group className="mb-3">
            <Form.Label>Email</Form.Label>
            <InputGroup>
              <InputGroup.Text>
                <EnvelopeFill />
              </InputGroup.Text>
              <Form.Control
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
              />
            </InputGroup>
          </Form.Group>

          <Row>
            <Form.Group className="mb-3">
              <Form.Label>First Name</Form.Label>
              <Form.Control
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Last Name</Form.Label>
              <Form.Control
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
              />
            </Form.Group>
          </Row>

          <Form.Group className="mb-3">
            <Form.Label>Phone Number</Form.Label>
            <div className="d-flex border rounded px-2 py-1 bg-white align-items-center">
              <div className="d-flex align-items-center me-2">
                <img
                  src={
                    formData.countryCode === "+1"
                      ? "https://flagcdn.com/us.svg"
                      : formData.countryCode === "+44"
                      ? "https://flagcdn.com/gb.svg"
                      : "https://flagcdn.com/in.svg"
                  }
                  alt="flag"
                  style={{ width: "24px", height: "16px", marginRight: "6px" }}
                />
                <select
                  name="countryCode"
                  value={formData.countryCode}
                  onChange={handleChange}
                  className="border-0 bg-white pe-1"
                >
                  <option value="+91">+91</option>
                  <option value="+1">+1</option>
                  <option value="+44">+44</option>
                </select>
              </div>
              <Form.Control
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="border-0 shadow-none"
              />
            </div>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Job Title</Form.Label>
            <Form.Control
              type="text"
              name="jobTitle"
              value={formData.jobTitle}
              onChange={handleChange}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Contact Owner</Form.Label>
            <Form.Select
              name="contactOwner"
              value={formData.contactOwner}
              onChange={handleChange}
            >
              <option value="">Choose</option>
              <option value="John Doe">John Doe</option>
              <option value="Jane Smith">Jane Smith</option>
            </Form.Select>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Lead Status</Form.Label>
            <Form.Select
              name="leadStatus"
              value={formData.leadStatus}
              onChange={handleChange}
            >
              <option value="">Choose</option>
              <option value="Open">Open</option>
              <option value="New">New</option>
              <option value="In Progress">In Progress</option>
            </Form.Select>
          </Form.Group>

          <Modal.Footer className="p-0 border-0">
            <div className="d-flex w-100 justify-content-between gap-2 px-3">
              <Button
                variant="light"
                onClick={handleClose}
                style={{ width: "48%", borderRadius: "0.375rem" }}
              >
                Cancel
              </Button>
              <Button
                variant="primary"
                onClick={handleSubmit}
                style={{ width: "48%", borderRadius: "0.375rem" }}
              >
                Save
              </Button>
            </div>
          </Modal.Footer>
        </Form>
      </Modal.Body>
    </Modal>
  );
};

export default EditLead;

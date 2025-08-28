import React, { useState, useEffect } from "react";
import axios from "axios";
import { Modal, Form, Button, Row, InputGroup } from "react-bootstrap";
import { EnvelopeFill } from "react-bootstrap-icons";
import "../../styles/Leadstyles/Leadpage.css";

const CreateLead = ({ show, handleClose, onCreate }) => {
  const [owners, setOwners] = useState([]);  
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

  const [errors, setErrors] = useState({});     

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/users")   
      .then((res) => {
        setOwners(res.data);
      })
      .catch((err) => console.error("Failed to fetch owners:", err));
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });

    // Clear error on change
    setErrors((prevErrors) => ({
      ...prevErrors,
      [e.target.name]: "",
    }));
  };

  const validateForm = () => {        
    const newErrors = {};
    if (!formData.email) newErrors.email = "Email is required";
    if (!formData.firstName) newErrors.firstName = "First name is required";
    if (!formData.lastName) newErrors.lastName = "Last name is required";
    if (!formData.phone) newErrors.phone = "Phone number is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {    
    if (!validateForm()) return;

    onCreate(formData);
    handleClose();
  };

  return (
    <Modal
      show={show}
      onHide={handleClose}
      backdrop="static"
      className="create-lead-modal"
      centered
    >
      <Modal.Header closeButton>
        <Modal.Title>Create Lead</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <Form>
          {/* Email */}
          <Form.Group className="mb-3">
            <Form.Label>
              Email <span className="text-danger">*</span>
            </Form.Label>
            <InputGroup>
              <InputGroup.Text>
                <EnvelopeFill />
              </InputGroup.Text>
              <Form.Control
                type="email"
                name="email"
                className="gray-border"
                placeholder="Enter"
                value={formData.email}
                onChange={handleChange}
                isInvalid={!!errors.email}
              />
              <Form.Control.Feedback type="invalid">
                {errors.email}
              </Form.Control.Feedback>
            </InputGroup>
          </Form.Group>

          {/* First and Last Name */}
          <Row>
            <Form.Group className="mb-3">
              <Form.Label>
                First Name <span className="text-danger">*</span>
              </Form.Label>
              <Form.Control
                type="text"
                name="firstName"
                className="gray-border"
                placeholder="Enter"
                value={formData.firstName}
                onChange={handleChange}
                isInvalid={!!errors.firstName}
              />
              <Form.Control.Feedback type="invalid">
                {errors.firstName}
              </Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>
                Last Name <span className="text-danger">*</span>
              </Form.Label>
              <Form.Control
                type="text"
                name="lastName"
                className="gray-border"
                placeholder="Enter"
                value={formData.lastName}
                onChange={handleChange}
                isInvalid={!!errors.lastName}
              />
              <Form.Control.Feedback type="invalid">
                {errors.lastName}
              </Form.Control.Feedback>
            </Form.Group>
          </Row>

          {/* Phone with Country Code */}
          <Form.Group className="mb-3">
            <Form.Label>
              Phone Number <span className="text-danger">*</span>
            </Form.Label>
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
                  style={{ fontSize: "0.9rem", outline: "none" }}
                >
                  <option value="+91">+91</option>
                  <option value="+1">+1</option>
                  <option value="+44">+44</option>
                </select>
              </div>
              <Form.Control
                type="tel"
                name="phone"
                placeholder="Enter"
                value={formData.phone}
                onChange={handleChange}
                className="border-0 shadow-none"
                style={{ flex: 1 }}
                isInvalid={!!errors.phone}
              />
            </div>
            {errors.phone && (
              <div className="text-danger small mt-1">{errors.phone}</div>
            )}
          </Form.Group>

          {/* Job Title */}
          <Form.Group className="mb-3">
            <Form.Label>Job Title</Form.Label>
            <Form.Control
              type="text"
              className="gray-border"
              name="jobTitle"
              placeholder="Enter"
              value={formData.jobTitle}
              onChange={handleChange}
            />
          </Form.Group>

          {/* Contact Owner */}
          <Form.Group className="mb-3">
            <Form.Label>Contact Owner</Form.Label> //-----------
            <Form.Select
              name="contactOwner"
              value={formData.contactOwner}
              onChange={handleChange}
            >
              <option value="">Choose</option>
              {owners.map((owner) => (
                <option
                  key={owner._id}
                  value={owner.firstName + " " + owner.lastName}
                >
                  {owner.firstName + " " + owner.lastName}
                </option>
              ))}
            </Form.Select>
          </Form.Group>

          {/* Lead Status */}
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
        </Form>
      </Modal.Body>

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
    </Modal>
  );
};

export default CreateLead;

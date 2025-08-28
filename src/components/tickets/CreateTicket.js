import React, { useEffect, useState } from "react";
import * as bootstrap from "bootstrap";
import "react-toastify/dist/ReactToastify.css";
import { toast } from "react-toastify";
import axios from "axios";

const CreateTicket = ({ onSave, ticket }) => {
  const [form, setForm] = useState({
    name: "",
    description: "",
    status: "",
    source: "",
    priority: "",
    owner: "",
  });

  const [errors, setErrors] = useState({});
  const [owners, setOwners] = useState([]);

    useEffect(() => {
    axios
      .get("http://localhost:5000/api/users")
      .then((res) => setOwners(res.data))
      .catch((err) => console.error("Failed to fetch owners:", err));
  }, []);

  // ✅ Update form when editing a ticket
    useEffect(() => {
    if (ticket) {
      setForm({
        name: ticket.name || "",
        description: ticket.description || "",
        status: ticket.status || "",
        source: ticket.source || "",
        priority: ticket.priority || "",
        owner: ticket.owner || "",
      });
    } else {
      setForm({
        name: "",
        description: "",
        status: "",
        source: "",
        priority: "",
        owner: "",
      });
    }
  }, [ticket]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ✅ Validation
  const validateForm = () => {
    const newErrors = {};
    if (!form.name) newErrors.name = "Ticket name is required";
    if (!form.description) newErrors.description = "Description is required";
    if (!form.status) newErrors.status = "Ticket status is required";
    if (!form.source) newErrors.source = "Source is required";
    if (!form.priority) newErrors.priority = "Priority is required";
    if (!form.owner) newErrors.owner = "Ticket owner is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      toast.error("Please fill all required fields!");
      return;
    }

    try {
      const url = ticket
        ? `${process.env.REACT_APP_API_URL}/api/ticket/${ticket._id}`
        : `${process.env.REACT_APP_API_URL}/api/ticket/`;
      const method = ticket ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!response.ok) throw new Error("Failed to save ticket");

      const data = await response.json();

      if (onSave) {
        onSave(data);
        toast.success("Ticket saved successfully!");
      }

      // ✅ Close offcanvas
      const offcanvas = bootstrap.Offcanvas.getInstance(
        document.getElementById("createTicket")
      );
      offcanvas.hide();

      // ✅ Reset form if creating new
      if (!ticket) {
        setForm({
          name: "",
          description: "",
          status: "",
          source: "",
          priority: "",
          owner: "",
        });
        setErrors({});
      }
    } catch (error) {
      console.error("Error saving ticket:", error);
      toast.error("Something went wrong while saving the ticket!");
    }
  };

  return (
    <div
      className="offcanvas offcanvas-end"
      tabIndex="-1"
      id="createTicket"
      aria-labelledby="createTicketLabel"
    >
      <div className="offcanvas-header">
        <h5 className="offcanvas-title">
          {ticket ? "Edit Ticket" : "Create Ticket"}
        </h5>
        <button
          type="button"
          className="btn-close"
          data-bs-dismiss="offcanvas"
        ></button>
      </div>

      <div className="offcanvas-body" style={{ borderTop: "1px solid #ccc" }}>
        <form onSubmit={handleSubmit}>
          {/* Ticket Name */}
          <div className="mb-3">
            <label className="form-label">
              Ticket Name <span className="text-danger">*</span>
            </label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              type="text"
              className={`form-control ${errors.name ? "is-invalid" : ""}`}
              placeholder="Enter"
            />
            {errors.name && <div className="invalid-feedback">{errors.name}</div>}
          </div>

          {/* Description */}
          <div className="mb-3">
            <label className="form-label">
              Description <span className="text-danger">*</span>
            </label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              className={`form-control ${errors.description ? "is-invalid" : ""}`}
              rows="3"
              placeholder="Enter"
            />
            {errors.description && (
              <div className="invalid-feedback">{errors.description}</div>
            )}
          </div>

          {/* Status & Source */}
          <div className="row mb-3">
            <div className="col">
              <label className="form-label">
                Ticket Status <span className="text-danger">*</span>
              </label>
              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                className={`form-select ${errors.status ? "is-invalid" : ""}`}
              >
                <option value="">Choose</option>
                <option value="open">Open</option>
                <option value="in-progress">In Progress</option>
                <option value="resolved">Resolved</option>
                <option value="closed">Closed</option>
              </select>
              {errors.status && (
                <div className="invalid-feedback">{errors.status}</div>
              )}
            </div>
            <div className="col">
              <label className="form-label">
                Source <span className="text-danger">*</span>
              </label>
              <select
                name="source"
                value={form.source}
                onChange={handleChange}
                className={`form-select ${errors.source ? "is-invalid" : ""}`}
              >
                <option value="">Choose</option>
                <option value="email">Email</option>
                <option value="phone">Phone</option>
                <option value="web">Web</option>
                <option value="chat">Chat</option>
                <option value="social">Social Media</option>
              </select>
              {errors.source && (
                <div className="invalid-feedback">{errors.source}</div>
              )}
            </div>
          </div>

          {/* Priority */}
          <div className="mb-3">
            <label className="form-label">
              Priority <span className="text-danger">*</span>
            </label>
            <select
              name="priority"
              value={form.priority}
              onChange={handleChange}
              className={`form-select ${errors.priority ? "is-invalid" : ""}`}
            >
              <option value="">Choose</option>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="urgent">Urgent</option>
            </select>
            {errors.priority && (
              <div className="invalid-feedback">{errors.priority}</div>
            )}
          </div>

          {/* Owner */}
      <div className="mb-3">
            <label className="form-label">
              Ticket Owner <span className="text-danger">*</span>
            </label>
            <select
              name="owner"
              value={form.owner}
              onChange={handleChange}
              className={`form-select ${errors.owner ? "is-invalid" : ""}`}
            >
              <option value="">Choose</option>
              {owners.map((owner) => (
                <option key={owner._id} value={owner.firstName + " " + owner.lastName}>
                  {owner.firstName} {owner.lastName}
                </option>
              ))}
            </select>
            {errors.owner && (
              <div className="invalid-feedback">{errors.owner}</div>
            )}
          </div>

          {/* Buttons */}
          <div className="d-flex justify-content-center gap-3 mt-5">
            <button
              type="button"
              className="btn btn-light px-5 border"
              data-bs-dismiss="offcanvas"
            >
              Cancel
            </button>
            <button type="submit" className="btn btn-primary px-5">
              {ticket ? "Update" : "Save"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateTicket;

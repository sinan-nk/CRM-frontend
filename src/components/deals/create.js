import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const CreateDeal = ({ isOpen, onClose, lead, onDealCreated }) => {
   const DATABASE_API=process.env.REACT_APP_API_BASE_URL;
   console.log("DATABASE_API",DATABASE_API);
  
  const [form, setForm] = useState({
    dealName: "",
    amount: "",
    stage: "Qualified Lead",
    closeDate: "",
    owner: "",
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (lead) {
      setForm({
        dealName: `${lead.firstName} ${lead.lastName} Deal`,
        amount: "",
        stage: "Qualified Lead",
        closeDate: "",
        owner: lead.contactOwner || "",
      });
    }
  }, [lead]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);

    if (!lead || !lead._id) {
      toast.error("Lead information is missing. Cannot create deal.");
      setSubmitting(false);
      return;
    }

    const dealData = {
      name: form.dealName, // 'name' matches schema
      stage: form.stage,
      closeDate: form.closeDate,
      createdDate: form.createdDate || undefined,
      owner: form.owner,
      amount: form.amount,
      leadId: lead._id,
      contactEmail: lead.email,
    };

    try {
      // 1. Create deal
    const dealRes = await axios.post(`${DATABASE_API}/deals`, dealData);
      if (dealRes.status !== 201 && dealRes.status !== 200) {
        alert(
          "Deal creation failed: " +
            (dealRes.data?.message || dealRes.statusText)
        );
        setSubmitting(false);
        return;
      }

      // 2. Delete lead
    // const leadRes = await axios.delete(
    //     `http://localhost:5000/api/leads/${lead._id}`
    //   );
    console.log("Attempting to delete lead at:", `${DATABASE_API}/leads/${lead._id}`);
    const leadRes = await axios.delete(`${DATABASE_API}/leads/${lead._id}`);
    console.log("Delete response:", leadRes.status, leadRes.data);

      if (leadRes.status !== 200 && leadRes.status !== 204) {
       toast.error(
          "Deal creation failed: " +
            (dealRes.data?.message || dealRes.statusText)
        );
        setSubmitting(false);
        return;
      }

      // 3. Callback to parent (e.g., to update list or show toast)
      if (onDealCreated) onDealCreated(dealData);

      // 4. Close offcanvas
      if (onClose) onClose();
    } catch (err) {
      const errorMsg =
        err.response?.data?.message ||
        err.message ||
        "Error creating deal or removing lead";
     toast.error(errorMsg);
      console.error("Deal creation error:", err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className={`offcanvas offcanvas-end ${isOpen ? "show" : ""}`}
      style={{ visibility: isOpen ? "visible" : "hidden" }}
      tabIndex="-1"
      aria-labelledby="createDealLabel"
    >
      <div className="offcanvas-header">
        <h5 className="offcanvas-title" id="createDealLabel">
          Create Deal
        </h5>
        <button type="button" className="btn-close" onClick={onClose}></button>
      </div>
      <div className="offcanvas-body">
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Deal Name</label>
            <input
              type="text"
              className="form-control"
              name="dealName"
              value={form.dealName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Amount</label>
            <input
              type="number"
              className="form-control"
              name="amount"
              value={form.amount}
              onChange={handleChange}
              min="0"
              step="0.01"
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Stage</label>
            <select
              className="form-select"
              name="stage"
              value={form.stage}
              onChange={handleChange}
            >
             
              <option value="Qualified Lead">Qualified Lead</option>
              <option value="Negotiation">Negotiation</option>
              <option value="Proposal Send">Proposal Send</option>
              <option value="Closed Won">Closed Won</option>
              <option value="Closed Lost">Closed Lost</option>
            </select>
          </div>

          <div className="mb-3">
            <label className="form-label">Close Date</label>
            <input
              type="date"
              className="form-control"
              name="closeDate"
              value={form.closeDate}
              onChange={handleChange}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Deal Owner</label>
            <input
              type="text"
              className="form-control"
              name="owner"
              value={form.owner}
              onChange={handleChange}
              required
            />
          </div>

          <div className="d-flex justify-content-end">
            <button
              type="button"
              className="btn btn-light me-2"
              onClick={onClose}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={submitting}
            >
              {submitting ? "Creating..." : "Create Deal"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateDeal;

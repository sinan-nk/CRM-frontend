import React, { useEffect, useState } from "react";

const EditDeal = ({ onSave, deal, isOpen, onClose }) => {
  const [form, setForm] = useState({
    name: "",
    owner: "",
    amount: "",
    stage: "",
    closeDate: ""
  });

  useEffect(() => {
    if (isOpen) {
      if (deal) {
        setForm({
          name: deal.name || "",
          owner: deal.owner || "",
          amount: deal.amount || "",
          stage: deal.stage || "",
          closeDate: deal.closeDate || ""
        });
      } else {
        setForm({
          name: "",
          owner: "",
          amount: "",
          stage: "",
          closeDate: ""
        });
      }
    }
  }, [deal, isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(form);
    onClose?.();
  };

  if (!isOpen) return null;

  return (
    <div className="offcanvas offcanvas-end show" style={{ visibility: 'visible' }}>
      <div className="offcanvas-header">
        <h5 className="offcanvas-title">{deal ? "Edit Deal" : "Create Deal"}</h5>
        <button 
          type="button" 
          className="btn-close" 
          onClick={onClose}
          aria-label="Close"
        ></button>
      </div>
      <div className="offcanvas-body">
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="dealName" className="form-label">
              Deal Name <span className="text-danger">*</span>
            </label>
            <input 
              id="dealName"
              name="name" 
              value={form.name} 
              onChange={handleChange} 
              type="text" 
              className="form-control" 
              placeholder="Enter deal name"
              required
            />
          </div>
          
          <div className="mb-3">
            <label htmlFor="dealOwner" className="form-label">
              Deal Owner <span className="text-danger">*</span>
            </label>
            <select 
              id="dealOwner"
              name="owner" 
              value={form.owner} 
              onChange={handleChange} 
              className="form-select" 
              required
            >
              <option value="">Select owner</option>
              <option value="Jane Cooper">Jane Cooper</option>
              <option value="Wade Warren">Wade Warren</option>
              <option value="Brooklyn Simmons">Brooklyn Simmons</option>
              <option value="Leslie Alexander">Leslie Alexander</option>
              <option value="Jenny Wilson">Jenny Wilson</option>
              <option value="Guy Hawkins">Guy Hawkins</option>
              <option value="Robert Fox">Robert Fox</option>
              <option value="Cameron Williamson">Cameron Williamson</option>
            </select>
          </div>
          
          <div className="mb-3">
            <label htmlFor="dealAmount" className="form-label">Amount</label>
            <input 
              id="dealAmount"
              name="amount" 
              value={form.amount} 
              onChange={handleChange} 
              type="number" 
              className="form-control" 
              placeholder="Enter amount"
              min="0"
              step="0.01"
            />
          </div>
          
          <div className="mb-3">
            <label htmlFor="dealStage" className="form-label">Deal Stage</label>
            <select 
              id="dealStage"
              name="stage" 
              value={form.stage} 
              onChange={handleChange} 
              className="form-select"
            >
              <option value="">Select stage</option>
              <option value="Presentation Scheduled">Presentation Scheduled</option>
              <option value="Qualified to Buy">Qualified to Buy</option>
              <option value="Contract Sent">Contract Sent</option>
              <option value="Closed Won">Closed Won</option>
              <option value="Appointment Scheduled">Appointment Scheduled</option>
              <option value="Decision Maker Bought In">Decision Maker Bought In</option>
              <option value="Closed Lost">Closed Lost</option>
            </select>
          </div>
          
          <div className="mb-4">
            <label htmlFor="closeDate" className="form-label">Close Date</label>
            <input 
              id="closeDate"
              name="closeDate" 
              value={form.closeDate} 
              onChange={handleChange} 
              type="date" 
              className="form-control"
            />
          </div>
          
          <div className="d-flex justify-content-between">
            <button 
              type="button" 
              className="btn btn-light" 
              onClick={onClose}
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="btn btn-primary"
            >
              {deal ? "Update" : "Save"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditDeal;
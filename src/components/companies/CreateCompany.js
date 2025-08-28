import React, { useEffect, useState } from "react";
import * as bootstrap from "bootstrap";

const CreateCompany = ({ onSave, company }) => {
  const [form, setForm] = useState({
    name: "",
    domain: "",
    owner: "",
    industry: "",
    type: "",
    city: "",
    country: "",
    phone: "",
    employees: "",
    revenue: "",
  });

  useEffect(() => {
    if (company) {
      setForm(company);
    } else {
      // Reset form when company is null (for Create mode)
      setForm({
        name: "",
        domain: "",
        owner: "",
        industry: "",
        type: "",
        city: "",
        country: "",
        phone: "",
        employees: "",
        revenue: "",
      });
    }
  }, [company]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(form);
    const offcanvas = bootstrap.Offcanvas.getInstance(
      document.getElementById("createCompany")
    );
    offcanvas.hide();
  };

  return (
    <div
      className="offcanvas offcanvas-end"
      tabIndex="-1"
      id="createCompany"
      aria-labelledby="createCompanyLabel"
    >
      <div className="offcanvas-header border-bottem">
        <h5 className="offcanvas-title">
          {company ? "Edit Company" : "Create Company"}
        </h5>
        <button
          type="button"
          className="btn-close"
          data-bs-dismiss="offcanvas"
        ></button>
      </div>
      <div className="offcanvas-body">
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Domain Name<span className="text-danger">*</span></label>
            <input
              name="domain"
              value={form.domain}
              onChange={handleChange}
              type="text"
              className="form-control"
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Company Name<span className="text-danger">*</span></label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              type="text"
              className="form-control"
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Company Owner<span className="text-danger">*</span></label>
            <input
              name="owner"
              value={form.owner}
              onChange={handleChange}
              type="text"
              className="form-control"
              required
            />
          </div>
          <div className="row mb-3">
            <div className="col">
              <label className="form-label">Industry</label>
              <select
                name="industry"
                value={form.industry}
                onChange={handleChange}
                className="form-select"
              >
                <option>Choose</option>
                <option>Healthcare</option>
                <option>Legal Services</option>
              </select>
            </div>
            <div className="col">
              <label className="form-label">Type</label>
              <select
                name="type"
                value={form.type}
                onChange={handleChange}
                className="form-select"
              >
                <option>Choose</option>
                <option>Customer</option>
                <option>Partner</option>
              </select>
            </div>
          </div>
          <div className="mb-3">
            <label className="form-label">City</label>
            <input
              name="city"
              value={form.city}
              onChange={handleChange}
              type="text"
              className="form-control"
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Country/Region</label>
            <input
              name="country"
              value={form.country}
              onChange={handleChange}
              type="text"
              className="form-control"
              required
            />
          </div>
          <div className="row mb-3">
            <div className="col">
              <label className="form-label">Employees</label>
              <input
                name="employees"
                value={form.employees}
                onChange={handleChange}
                type="number"
                className="form-control"
                required
              />
            </div>
            <div className="col">
              <label className="form-label">Annual Revenue</label>
              <input
                name="revenue"
                value={form.revenue}
                onChange={handleChange}
                type="text"
                className="form-control"
                required
              />
            </div>
          </div>
          <div className="mb-3">
            <label className="form-label">
              Phone <span className="text-danger">*</span>
            </label>
            <div className="d-flex border rounded px-2 py-1 bg-white align-items-center">
              {/* Country Flag & Dropdown */}
              <div className="d-flex align-items-center me-2">
                <img
                  src={
                    form.countryCode === "+1"
                      ? "https://flagcdn.com/us.svg"
                      : form.countryCode === "+44"
                      ? "https://flagcdn.com/gb.svg"
                      : "https://flagcdn.com/in.svg"
                  }
                  alt="flag"
                  style={{ width: "24px", height: "16px", marginRight: "6px" }}
                />
                <select
                  name="countryCode"
                  value={form.countryCode}
                  onChange={handleChange}
                  className="border-0 bg-white pe-1"
                  style={{ fontSize: "0.9rem", outline: "none" }}
                >
                  <option value="+91">+91</option>
                  <option value="+1">+1</option>
                  <option value="+44">+44</option>
                </select>
              </div>

              {/* Phone Input */}
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="Enter phone number"
                className="form-control border-0 shadow-none"
                style={{ flex: 1 }}
                required
              />
            </div>
          </div>
          <div className="d-flex justify-content-between">
            <button
              type="button"
              className="btn btn-light px-5 mx-3"
              data-bs-dismiss="offcanvas"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary px-5 mx-3"
              style={{
                backgroundColor: "rgb(84, 69, 206)",
                borderColor: "rgb(84, 69, 206)",
                lor: "#fff",
              }}
            >
              {company ? "Update" : "Save"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateCompany;

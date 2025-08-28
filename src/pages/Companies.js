// CompaniesPage.jsx

import React, { useState, useEffect } from "react";
import CreateCompany from "../components/companies/CreateCompany";
import FilterDropdown from "../components/companies/FilterDropdown";
import Pagination from "../components/companies/Pagination";
import "../styles/companie-Style/companies.module.css";
import * as bootstrap from "bootstrap";
import { Link } from "react-router-dom";
import axios from "axios";

const Companies = () => {
  const [companies, setCompanies] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState({
    industry: "",
    city: "",
    country: "",
    status: "",
    date: "",
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [editingCompany, setEditingCompany] = useState(null);

  const pageSize = 5;

  useEffect(() => {
    setCurrentPage(1);
  }, [
    filters.industry,
    filters.city,
    filters.country,
    filters.status,
    filters.date,
    searchTerm,
  ]);

  useEffect(() => {
    const fetchCompanies = async () => {
      try {
        const response = await axios.get(`${process.env.REACT_APP_API_URL}/api/companies`);
        setCompanies(response.data);
        console.log(response);
        
      } catch (error) {
        console.error("Error fetching companies:", error);
      }
    };
    fetchCompanies();
  }, []);

  const handleSave = async (newCompany) => { 
    try {
      if (editingCompany) {
        const { data } = await axios.put(
          `${process.env.REACT_APP_API_URL}/api/companies/${editingCompany._id}`,
          newCompany
        );
        setCompanies((prev) =>
          prev.map((c) => (c._id === editingCompany._id ? data : c))
        );
      } else {
       const { data } = await axios.post(`${process.env.REACT_APP_API_URL}/api/companies`, newCompany);

        setCompanies((prev) => [...prev, data]);
      }
      setEditingCompany(null);
    } catch (error) {
      console.error("Error saving company:", error);
    }
  };

  const openCreateForm = () => {
    setEditingCompany(null);
    setTimeout(() => {
      const offcanvas = new bootstrap.Offcanvas(document.getElementById("createCompany"));
      offcanvas.show();
    }, 100);
  };

  const handleEdit = (company) => {
    setEditingCompany(company);
    setTimeout(() => {
      const offcanvas = new bootstrap.Offcanvas(document.getElementById("createCompany"));
      offcanvas.show();
    }, 100);
  };

  const filteredCompanies = companies.filter((company) => {
    const matchesIndustry =
      !filters.industry ||
      company.industry.toLowerCase() === filters.industry.toLowerCase();
    const matchesCity =
      !filters.city || company.city.toLowerCase() === filters.city.toLowerCase();
    const matchesCountry =
      !filters.country || company.country.toLowerCase() === filters.country.toLowerCase();
    const matchesStatus =
      !filters.status || (company.status && company.status.toLowerCase() === filters.status.toLowerCase());
    const matchesDate = !filters.date || (company.createdDate && company.createdDate.startsWith(filters.date));
    const matchesSearch =
      company.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (company.phone && company.phone.toLowerCase().includes(searchTerm.toLowerCase())) ||
      company.city.toLowerCase().includes(searchTerm.toLowerCase());

    return (
      matchesIndustry &&
      matchesCity &&
      matchesCountry &&
      matchesStatus &&
      matchesDate &&
      matchesSearch
    );
  });

  const totalPages = Math.ceil(filteredCompanies.length / pageSize);
  const paginatedCompanies = filteredCompanies.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  return (
    <div className="container-fluid py-4">
      <div className="bg-white p-3 rounded">
        <div className="d-flex justify-content-between align-items-center mb-3 border-bottom">
          <h4>Companies</h4>
          <div className="d-flex gap-2 mb-2">
            <button className="btn custom-outline-purple px-4">Import</button>
            <button className="btn custom-purple px-4" onClick={openCreateForm}>
              Create
            </button>
          </div>
        </div>

        <div className="d-flex justify-content-between align-items-center mb-3 bg-Light">
          <div className="position-relative w-25">
            <input
              type="text"
              className="serchbar form-control ps-5 bg-light"
              placeholder="Search phone, name, city"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="position-absolute top-50 start-0 translate-middle-y ms-3 text-muted"
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>

          <div className="col-4">
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          </div>
        </div>
      </div>

      <div className="bg-white p-3 mt-1 rounded">
        <div className="d-flex flex-wrap gap-1 mb-3">
          <div style={{ width: "160px" }} className="position-relative">
            <FilterDropdown
              label="Industry Type"
              value={filters.industry}
              options={[
                "Legal Services",
                "Healthcare",
                "Real Estate",
                "Marketing",
                "Retail & E-commerce",
                "Logistics ",
                "Financial Advisory",
              ]}
              onChange={(val) => setFilters({ ...filters, industry: val })}
            />
          </div>

          <div style={{ width: "160px" }}>
            <FilterDropdown
              label="City"
              value={filters.city}
              options={[
                "Toronto",
                "Amsterdam",
                "Bangalore",
                "Zurich",
                "Austin",
                "Dubai",
                "London",
              ]}
              onChange={(val) => setFilters({ ...filters, city: val })}
            />
          </div>

          <div style={{ width: "160px" }}>
            <FilterDropdown
              label="Country/Region"
              value={filters.country}
              options={[
                "Canada",
                "Netherlands",
                "India",
                "Switzerland",
                "USA",
                "UAE",
                "UK",
              ]}
              onChange={(val) => setFilters({ ...filters, country: val })}
            />
          </div>

          <div style={{ width: "160px" }}>
            <FilterDropdown
              label="Lead Status"
              value={filters.status}
              options={["Active", "Inactive"]}
              onChange={(val) => setFilters({ ...filters, status: val })}
            />
          </div>

          <div style={{ width: "160px" }}>
            <input
              type="date"
              className="form-control form-control-sm"
              value={filters.date}
              onChange={(e) => setFilters({ ...filters, date: e.target.value })}
            />
          </div>
        </div>

        <div className="table-responsive rounded shadow-sm">
          <table className="table table-hover align-middle text-nowrap">
            <thead className="bg-primary text-white fw-smibold">
              <tr>
                <th scope="col">
                  <input type="checkbox" />
                </th>
                <th scope="col">COMPANY NAME</th>
                <th scope="col">OWNER</th>
                <th scope="col">PHONE</th>
                <th scope="col">INDUSTRY</th>
                <th scope="col">CITY</th>
                <th scope="col">COUNTRY</th>
                <th scope="col">CREATED DATE</th>
                <th scope="col">ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {paginatedCompanies.map((company) => (
                <tr key={company._id}>
                  <td>
                    <input type="checkbox" />
                  </td>
                  <td>
                    <Link
                      to={`/companies/${company._id}`}
                      className="text-decoration-none  text-black "
                    >
                      {company.name}
                    </Link>
                  </td>
                  <td>{company.owner}</td>
                  <td>{company.phone}</td>
                  <td>{company.industry}</td>
                  <td>{company.city}</td>
                  <td>{company.country}</td>
                  <td>{company.createdDate}</td>
                  <td>
                    <button
                      className="btn btn-sm"
                      onClick={() => handleEdit(company)}
                      title="Edit"
                    >
                      <i className="costom-icon bi bi-pencil-fill "></i>
                    </button>
                    <Link
                      to={`/companies/${company._id}`}
                      className="btn btn-sm"
                      title="View Details"
                    >
                      <i className="costom-icon bi bi-eye-fill  "></i>
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <CreateCompany onSave={handleSave} company={editingCompany} />
    </div>
  );
};

export default Companies;

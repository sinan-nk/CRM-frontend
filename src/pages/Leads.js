import {
  Container,
  Row,
  Col,
  Form,
  InputGroup,
  Table,
  Button,
  Pagination as BSPagination,
} from "react-bootstrap";
import React, { useState, useEffect } from "react";
import axios from "axios";
import { ChevronLeft, ChevronRight } from "react-bootstrap-icons";
import CreateLead from "./LeadsPage/CreateLead";
// import leadData from "../data/LeadsData";
import { useNavigate } from "react-router-dom";

import EditLead from "./LeadsPage/EditLead";
import "bootstrap-icons/font/bootstrap-icons.css";

export function Leads() {
  const [editingLead, setEditingLead] = useState(null);
  const [createdDateFilter, setCreatedDateFilter] = useState("");
  const [showCreateModal, setShowCreateModal] = useState(false);

  const [leads, setLeads] = useState([]);
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [leadStatusFilter, setLeadStatusFilter] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const leadsPerPage = 5;

  const filteredLeads = leads.filter((lead) => {
    const search = searchTerm.toLowerCase();

    const fullName = `${lead.firstName || ""} ${
      lead.lastName || ""
    }`.toLowerCase();
    const email = lead.email || "";
    const phone = lead.phone || "";

    const matchesSearch =
      fullName.includes(search) ||
      email.toLowerCase().includes(search) ||
      phone.includes(search);

    const matchesStatus =
      leadStatusFilter === "" || lead.leadStatus === leadStatusFilter;
    const matchesCreatedDate =
      createdDateFilter === "" || lead.createdDate === createdDateFilter;

    return matchesSearch && matchesStatus && matchesCreatedDate;
  });
  const totalPages = Math.ceil(filteredLeads.length / leadsPerPage);

  const indexOfLastLead = currentPage * leadsPerPage;
  const indexOfFirstLead = indexOfLastLead - leadsPerPage;
  const currentLeads = filteredLeads.slice(indexOfFirstLead, indexOfLastLead);

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case "Open":
        return "badge-open";
      case "New":
        return "badge-new";
      case "In Progress":
        return "badge-inprogress";
      default:
        return "bg-secondary";
    }
  };
  //fetch
  useEffect(() => {
    fetchLeads();
  }, []);

  const fetchLeads = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/leads");
      //  const response = await axios.get(`${process.env.REACT_APP_API_BASE_URL}/leads`);
      setLeads(response.data);
    } catch (error) {
      console.error("Error fetching leads:", error);
    }
  };
  //create
  const handleCreate = async (leadData) => {
  try {
    const response = await axios.post(
      "http://localhost:5000/api/leads",
      leadData
    );
    setLeads((prev) => [response.data, ...prev]); // ✅ add new lead at the top
    setShowCreateModal(false); // close modal
  } catch (error) {
    console.error("Failed to create lead:", error);
  }
};

  //update
  const updateLead = async (updatedData) => {
    try {
      const response = await axios.patch(
        `http://localhost:5000/api/leads/${updatedData._id}`,
        updatedData
      );
      console.log("Lead updated:", response.data);

      // Optionally refresh the leads list
      fetchLeads();
    } catch (error) {
      console.error("Error updating lead:", error);
    }
  };

  const handlePageChange = (pageNumber) => {
    if (pageNumber < 1 || pageNumber > totalPages) return;
    setCurrentPage(pageNumber);
  };

  const renderPaginationItems = () => {
    const items = [];
    for (let page = 1; page <= totalPages; page++) {
      items.push(
        <BSPagination.Item
          key={page}
          active={page === currentPage}
          onClick={() => handlePageChange(page)}
        >
          {page}
        </BSPagination.Item>
      );
    }
    return items;
  };

  return (
    <Container fluid className="p-4 bg-light">
      <div className="bg-white p-3 rounded shadow-sm ">
        {/* Top section: Leads title, Import/Create buttons */}
        <Row className="mb-4 align-items-center">
          <Col xs={6}>
            <h4 className="mb-0">Leads</h4>
          </Col>
          <Col xs={6} className="text-end">
            <Button
              variant="outline-secondary"
              className="me-2 px-4 py-2 fw-bold"
            >
              Import
            </Button>
            <Button
              variant="primary"
              className="px-4 py-2 fw-bold"
              onClick={() => setShowCreateModal(true)}
            >
              Create
            </Button>
          </Col>
        </Row>
        <hr
          style={{
            borderTop: "2px solid #a6a9acff",
            marginTop: "1rem",
            marginBottom: "1rem",
            width: "100%",
            marginLeft: "auto",
            marginRight: "auto",
          }}
        />
        {/* Search, Pagination, and Filters */}
        <Row className="mb-3 align-items-center">
          {/* Search Box */}
          <Col xs={12} md={4}>
            <InputGroup
              className="custom-rounded-box bg-white border px-3 py-2 shadow-sm"
              style={{ maxWidth: "450px", borderColor: "#ced4da" }}
            >
              <span className="d-flex align-items-center pe-2">
                <i className="bi bi-search text-muted fs-5"></i>
              </span>
              <Form.Control
                type="text"
                placeholder="Search phone, name, email"
                className="border-0 bg-white shadow-none px-2"
                style={{ height: "100%" }}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </InputGroup>
          </Col>

          {/* Pagination controls */}
          <Col
            xs={12}
            md={8}
            className="d-flex justify-content-end align-items-center mt-3 mt-md-0"
          >
            <BSPagination
              size="sm"
              className="mb-0 custom-pagination d-flex gap-2"
            >
              <BSPagination.Prev
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
              >
                <ChevronLeft /> Previous
              </BSPagination.Prev>

              {renderPaginationItems()}

              <BSPagination.Next
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
              >
                Next <ChevronRight />
              </BSPagination.Next>
            </BSPagination>
          </Col>
        </Row>
        <hr
          style={{
            borderTop: "2px solid #a6a9acff",
            marginTop: "1rem",
            marginBottom: "1rem",
            width: "100%", // ✅ Set desired width
            marginLeft: "auto", // ✅ Center the <hr>
            marginRight: "auto",
          }}
        />
        {/* Filter Dropdowns */}
        <Row className="mb-3 align-items-center">
          <Col xs={12} md={2}>
            <Form.Select
              aria-label="Lead Status"
              className="custom-rounded-box px-3 py-2 bg-white border"
              style={{
                borderColor: "#ced4da",
                boxShadow: "none",
                outline: "none",
              }}
              value={leadStatusFilter}
              onChange={(e) => setLeadStatusFilter(e.target.value)}
            >
              <option value="">Lead Status</option>
              <option value="Open">Open</option>
              <option value="New">New</option>
              <option value="In Progress">In Progress</option>
              {/* Add more statuses as needed */}
            </Form.Select>
          </Col>

          <Col xs={12} md={2}>
            <Form.Control
              type="date"
              className="custom-rounded-box bg-white border px-3 py-2"
              style={{
                borderColor: "#ced4da",
                borderRadius: "10px",
                maxWidth: "450px",
              }}
              value={createdDateFilter}
              onChange={(e) => setCreatedDateFilter(e.target.value)}
            />
          </Col>
        </Row>

        {/* Leads Table */}
        <div className="bg-white rounded shadow-sm overflow-hidden">
          <Table hover responsive className="mb-0">
            <thead className="custom-thead">
              <tr>
                <th className="py-3 px-3">
                  <Form.Check type="checkbox" />
                </th>
                <th className="py-3">NAME</th>
                <th className="py-3">EMAIL</th>
                <th className="py-3">PHONE NUMBER</th>
                <th className="py-3">CREATED DATE</th>
                <th className="py-3">LEAD STATUS</th>
                <th className="py-3">ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {currentLeads.map((lead) => (
                <tr key={lead._id} style={{ cursor: "default" }}>
                  <td>
                    <Form.Check type="checkbox" />
                  </td>
                  <td>{`${lead.firstName} ${lead.lastName}`}</td>
                  <td>{lead.email}</td>
                  <td>{lead.phone}</td>
                  <td>{lead.createdDate}</td>
                  <td>
                    <span
                      className={`badge ${getStatusBadgeClass(
                        lead.leadStatus
                      )} py-2 px-3 fw-bold`}
                    >
                      {lead.leadStatus}
                    </span>
                  </td>
                  <td className="text-end">
                    <div className="d-flex  align-items-center gap-3">
                      <i
                        className="costom-icon  bi bi-pencil-fill"
                        size={18}
                        style={{ cursor: "pointer" }}
                        onClick={() => setEditingLead(lead)}
                      ></i>

                      <i
                        className="costom-icon  bi bi-eye-fill "
                        size={18}
                        style={{ cursor: "pointer" }}
                        onClick={() => navigate(`/leads/${lead._id}`)}
                      ></i>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </div>

        <CreateLead
          show={showCreateModal}
          handleClose={() => setShowCreateModal(false)}
          onCreate={handleCreate}
        />

        <EditLead
          show={!!editingLead}
          handleClose={() => setEditingLead(null)}
          initialData={editingLead}
          onSave={updateLead}
        />
      </div>
    </Container>
  );
}

export default Leads;

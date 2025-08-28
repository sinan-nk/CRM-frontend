import React, { useState, useEffect } from "react";
import FilterDropdown from "../components/tickets/FilterDropdown";
import Pagination from "../components/tickets/Pagination";
import "../styles/ticketStyle/Tickets.css";
import * as bootstrap from "bootstrap";
import { Link, useNavigate } from "react-router-dom";
import CreateTicket from "../components/tickets/CreateTicket";
import { FaSearch } from "react-icons/fa";

export const Tickets = () => {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState({
    owner: "",
    status: "",
    source: "",
    priority: "",
    date: "",
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [editingTicket, setEditingTicket] = useState(null);

  const pageSize = 5;
  const navigate = useNavigate();

  // ✅ Fetch tickets from backend
  const fetchTickets = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${process.env.REACT_APP_API_URL}/api/ticket/`);
      const data = await res.json();
      setTickets(data);
    } catch (error) {
      console.error("Error fetching tickets:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  // ✅ Reset to first page if filters/search changes
  useEffect(() => {
    setCurrentPage(1);
  }, [filters, searchTerm]);

  // ✅ Create / Update Ticket
  const handleSave = async (ticketData) => {
    try {
      let url = `${process.env.REACT_APP_API_URL}/api/ticket/`;
      let method = "POST";

      if (editingTicket?._id) {
        url = `${process.env.REACT_APP_API_URL}/api/ticket/${editingTicket._id}`;
        method = "PUT";
      }

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(ticketData),
      });

      if (!res.ok) throw new Error("Failed to save ticket");
      const savedTicket = await res.json();

      // Update state
      if (editingTicket) {
        setTickets((prev) =>
          prev.map((t) => (t._id === savedTicket._id ? savedTicket : t))
        );
      } else {
        setTickets((prev) => [...prev, savedTicket]);
      }

      setEditingTicket(null);

      // ✅ Close offcanvas after save
      const offcanvas = bootstrap.Offcanvas.getInstance(
        document.getElementById("createTicket")
      );
      offcanvas?.hide();
    } catch (error) {
      console.error("Error saving ticket:", error);
      alert("Something went wrong while saving ticket!");
    }
  };

  // ✅ Open Create Form
  const openCreateForm = () => {
    setEditingTicket(null);
    const offcanvasEl = document.getElementById("createTicket");
    const offcanvas = new bootstrap.Offcanvas(offcanvasEl);
    offcanvas.show();
  };

  // ✅ Open Edit Form
  const handleEdit = (ticket) => {
    setEditingTicket(ticket);
    const offcanvasEl = document.getElementById("createTicket");
    const offcanvas = new bootstrap.Offcanvas(offcanvasEl);
    offcanvas.show();
  };

  // ✅ Navigate to details page
  const viewDetail = (id) => {
    navigate(`/tickets/${id}`);
  };

  // ✅ Display mapping
  const getDisplayText = (value, type) => {
    const displayMaps = {
      status: {
        open: "Open",
        "in-progress": "In Progress",
        resolved: "Resolved",
        closed: "Closed",
      },
      priority: {
        low: "Low",
        medium: "Medium",
        high: "High",
        urgent: "Urgent",
      },
      source: {
        email: "Email",
        phone: "Phone",
        web: "Web",
        chat: "Chat",
        social: "Social Media",
      },
      owner: {
        "john-doe": "John Doe",
        "jane-smith": "Jane Smith",
        "mike-johnson": "Mike Johnson",
        "sarah-wilson": "Sarah Wilson",
      },
    };
    return displayMaps[type]?.[value] || value;
  };

  // ✅ Filtering tickets
  const filteredTickets = tickets
    .filter((ticket) => {
      return (
        (!filters.owner || ticket.owner === filters.owner) &&
        (!filters.status || ticket.status === filters.status) &&
        (!filters.source || ticket.source === filters.source) &&
        (!filters.priority || ticket.priority === filters.priority) &&
        (!filters.date || ticket.createdDate?.startsWith(filters.date)) &&
        (ticket.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          ticket.description
            ?.toLowerCase()
            .includes(searchTerm.toLowerCase()) ||
          getDisplayText(ticket.owner, "owner")
            .toLowerCase()
            .includes(searchTerm.toLowerCase()))
      );
    })
    .sort((a, b) => new Date(b.createdDate) - new Date(a.createdDate));

  const totalPages = Math.ceil(filteredTickets.length / pageSize);
  const paginatedTickets = filteredTickets.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  // ✅ Utility function to extract unique values
  const getUniqueOptions = (tickets, key) => {
    return [...new Set(tickets.map((t) => t[key]).filter(Boolean))].map(
      (val) => ({
        value: val,
        label: getDisplayText(val, key), // ✅ still show user-friendly text
      })
    );
  };
  return (
    <div className="container-fluid py-4">
      <div className="bg-white rounded">
        <div className="d-flex justify-content-between align-items-center p-3">
          <h4>Tickets</h4>
          <div className="d-flex flex-column flex-sm-row gap-2">
            <button className="btn custom-outline-purple px-4">Import</button>
            <button className="btn custom-purple px-4" onClick={openCreateForm}>
              Create
            </button>
          </div>
        </div>
        <hr className="border border-2 my-0" />

        <div className="d-flex flex-column flex-sm-row justify-content-between align-items-center mb-3 p-3">
          <div className="position-relative w-25">
            <span
              className="position-absolute top-50 start-0 translate-middle-y ps-3"
              style={{ color: "#a0a3bd", fontSize: 18 }}>
              <FaSearch />
            </span>
            <input
              type="text"
              className="form-control bg-light border-1 text-secondary ps-5"
              placeholder="Search name, owner"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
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

      <div className="bg-white p-3 mt-3 rounded">
        {/* ✅ Filters */}
        {/* ✅ Filters */}
        <div className="d-flex flex-wrap gap-2 mb-3">
          <div style={{ width: "160px" }}>
            <FilterDropdown
              label="Ticket Owner"
              value={filters.owner}
              options={getUniqueOptions(tickets, "owner")}
              onChange={(val) => setFilters({ ...filters, owner: val })}
            />
          </div>

          <div style={{ width: "160px" }}>
            <FilterDropdown
              label="Ticket Status"
              value={filters.status}
              options={getUniqueOptions(tickets, "status")}
              onChange={(val) => setFilters({ ...filters, status: val })}
            />
          </div>

          <div style={{ width: "160px" }}>
            <FilterDropdown
              label="Source"
              value={filters.source}
              options={getUniqueOptions(tickets, "source")}
              onChange={(val) => setFilters({ ...filters, source: val })}
            />
          </div>

          <div style={{ width: "160px" }}>
            <FilterDropdown
              label="Priority"
              value={filters.priority}
              options={getUniqueOptions(tickets, "priority")}
              onChange={(val) => setFilters({ ...filters, priority: val })}
            />
          </div>

          <div style={{ width: "160px" }}>
            <input
              type="date"
              className="form-control form-control-sm"
              placeholder="Created Date"
              value={filters.date}
              onChange={(e) => setFilters({ ...filters, date: e.target.value })}
            />
          </div>
        </div>

        {/* ✅ Table */}
        {loading ? (
          <p>Loading tickets...</p>
        ) : (
          <div className="table-responsive rounded shadow-sm text-sm">
            <table className="table table-hover align-middle text-nowrap">
              <thead className="bg-primary text-white fw-semibold small">
                <tr>
                  <th>
                    <input
                      type="checkbox"
                      className="form-check-input border-2 rounded-1"
                    />
                  </th>
                  <th>TICKET NAME</th>
                  <th>TICKET STATUS</th>
                  <th>PRIORITY</th>
                  <th>SOURCE</th>
                  <th>TICKET OWNER</th>
                  <th>CREATED DATE</th>
                  <th>ACTIONS</th>
                </tr>
              </thead>
              <tbody className="text-secondary small">
                {paginatedTickets.map((ticket) => (
                  <tr key={ticket._id}>
                    <td>
                      <input
                        type="checkbox"
                        className="form-check-input border-2 rounded-1"
                      />
                    </td>
                    <td>
                      <Link
                        to={`/tickets/${ticket._id}`}
                        className="text-decoration-none text-black">
                        {ticket.name}
                      </Link>
                    </td>
                    <td>{getDisplayText(ticket.status, "status")}</td>
                    <td>{getDisplayText(ticket.priority, "priority")}</td>
                    <td>{getDisplayText(ticket.source, "source")}</td>
                    <td>{getDisplayText(ticket.owner, "owner")}</td>
                    <td>{ticket.createdDate}</td>
                    <td>
                      <button
                        className="btn btn-sm"
                        onClick={() => handleEdit(ticket)}
                        title="Edit">
                        <i className="bi bi-pencil-fill text-primary"></i>
                      </button>
                      <button
                        className="btn btn-sm"
                        onClick={() => viewDetail(ticket._id)}
                        title="View">
                        <i className="bi bi-eye-fill text-primary"></i>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* ✅ Ticket Create/Edit Form */}
      <CreateTicket onSave={handleSave} ticket={editingTicket} />
    </div>
  );
};

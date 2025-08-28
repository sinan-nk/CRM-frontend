import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "../../styles/ticketStyle/DetailPage.css";
import {
  ChevronLeft,
  ChevronDown,
  ChevronRight,
  Edit,
  Star,
  Search
} from "lucide-react";
import * as bootstrap from "bootstrap";
import CreateTicket from "./CreateTicket"; // ✅ Reuse the same form
import ActivitiesButtons from "../common/ActivitiesButtons";
import ActivitiesTabs from "../common/ActivitiesTabs";
import AttachmentsSection from "../common/AttachmentsSection"

const TicketDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [ticket, setTicket] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("Activity");
  const [isAboutOpen, setIsAboutOpen] = useState(true);
  const [editingTicket, setEditingTicket] = useState(null);
  const [activities, setActivities] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  // ✅ Fetch ticket from backend
  useEffect(() => {
    const fetchTicket = async () => {
      try {
        setLoading(true);
        const res = await fetch(
          `${process.env.REACT_APP_API_URL}/api/ticket/${id}`
        );
        if (!res.ok) throw new Error("Ticket not found");
        const data = await res.json();
        setTicket(data);
      } catch (error) {
        console.error("Error fetching ticket:", error);
        setTicket(null);
      } finally {
        setLoading(false);
      }
    };

    fetchTicket();
  }, [id]);

  // ✅ Handle Edit (Open Offcanvas)
  const handleEdit = () => {
    setEditingTicket(ticket);
    const offcanvasEl = document.getElementById("createTicket");
    const offcanvas = new bootstrap.Offcanvas(offcanvasEl);
    offcanvas.show();
  };

  // ✅ Save Edited Ticket
  const handleSave = async (ticketData) => {
    try {
      const res = await fetch(
        `${process.env.REACT_APP_API_URL}/api/ticket/${ticket._id}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(ticketData),
        }
      );

      if (!res.ok) throw new Error("Failed to update ticket");
      const updatedTicket = await res.json();

      // update state
      setTicket(updatedTicket);
      setEditingTicket(null);

      // close offcanvas
      const offcanvas = bootstrap.Offcanvas.getInstance(
        document.getElementById("createTicket")
      );
      offcanvas?.hide();
    } catch (error) {
      console.error("Error updating ticket:", error);
      alert("Something went wrong while updating ticket!");
    }
  };

  if (loading) return <div className="container mt-5">⏳ Loading...</div>;
  if (!ticket) return <div className="container mt-5">❌ Ticket not found</div>;

  return (
    <div className="p-4 bg-white rounded shadow-sm">
      <div className="row">
        {/* Left Sidebar */}
        <div className="col-md-3">
          <button
            className="btn btn-link text-decoration-none text-dark fw-semibold mb-3 p-0"
            onClick={() => navigate("/tickets")}>
            <ChevronLeft className="me-2" size={18} />
            Tickets
          </button>

          {/* Ticket Title */}
          <div className="d-flex align-items-center mb-3">
            <div
              className="me-3 border rounded-circle d-flex justify-content-center align-items-center bg-light fw-bold text-primary"
              style={{ width: 40, height: 40 }}>
              {ticket.name?.charAt(0)}
            </div>
            <h5 className="mb-0">{ticket.name}</h5>
          </div>

          {/* Status */}
          <div className="text-muted small d-flex align-items-center mb-3">
            Status:
            <span className="badge bg-light text-dark border ms-2">
              {ticket.status}
              <ChevronDown className="ms-1" size={14} />
            </span>
          </div>

          {/* ✅ Reusable Activities Buttons */}
         <ActivitiesButtons
                     onAddActivity={(newItem) =>
                       setActivities((prev) => [...prev, newItem])
                     }
                     moduleType="ticket"
                     moduleId={ticket._id}
                   />

          <hr />

          {/* About Ticket */}
          <div>
            <div
              className="d-flex justify-content-between align-items-center mb-3"
              style={{ cursor: "pointer" }}
              onClick={() => setIsAboutOpen((prev) => !prev)}>
              <div className="d-flex align-items-center">
                {isAboutOpen ? (
                  <ChevronDown size={16} className="me-1" />
                ) : (
                  <ChevronRight size={16} className="me-1" />
                )}
                <span className="fw-bold">About this Ticket</span>
              </div>
              <Edit
                size={16}
                className="text-primary"
                onClick={(e) => {
                  e.stopPropagation(); // prevent toggle
                  handleEdit();
                }}
                style={{ cursor: "pointer" }}
              />
            </div>

            {isAboutOpen && (
              <div className="small">
                <Info label="Ticket Description" value={ticket.description} />
                <Info label="Ticket Owner" value={ticket.owner} />
                <Info label="Priority" value={ticket.priority} />
                <Info label="Created Date" value={ticket.createdDate} />
              </div>
            )}
          </div>
        </div>

        {/* Center Content */}
        <div className="col-md-6 p-4">
          <div className="position-relative mb-4">
        <Search
          size={16}
          className="position-absolute top-50 start-0 translate-middle-y ms-2 text-muted"
        />
        <input
          type="text"
          className="form-control ps-5"
          placeholder="Search activities"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div> 
        <ActivitiesTabs
            activities={activities}
            setActivities={setActivities}
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            moduleType="ticket"
            moduleId={ticket._id}
          />
        </div>

        {/* Right Sidebar */}
        <div className="col-md-3">
          {/* AI Summary */}
          <div className="bg-light p-3 rounded mb-3 border border-2 border-primary">
            <strong>
              <Star className="text-primary me-2" />
              AI Ticket Summary
            </strong>
            <p className="text-muted small mt-2">
              The ticket titled <strong>"{ticket.name}"</strong> currently has
              no associated conversation, call, or note transcripts.
            </p>
          </div>

          {/* Attachments */}
         <AttachmentsSection modelType="Ticket" recordId={ticket._id} />

        </div>
      </div>

      {/* ✅ Edit Ticket Form Offcanvas */}
      <CreateTicket onSave={handleSave} ticket={editingTicket} />
    </div>
  );
};

const Info = ({ label, value }) => (
  <div className="mb-3">
    <div className="text-muted">{label}</div>
    <strong>{value}</strong>
  </div>
);

export default TicketDetail;

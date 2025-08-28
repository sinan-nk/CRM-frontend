import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  ChevronLeft,
  ChevronDown,
  ChevronRight,
  Edit,
  Star,
  Copy,
} from "lucide-react";
import * as bootstrap from "bootstrap";
import ActivitiesButtons from "../common/ActivitiesButtons";
import ActivitiesTabs from "../common/ActivitiesTabs";

import "../../styles/companie-Style/CompanyDetail.css";
import AttachmentsSection from "../common/AttachmentsSection"

// ✅ Define Info first
const Info = ({ label, value }) => (
  <div className="mb-2">
    <small className="text-muted d-block">{label}</small>
    <span>{value || "—"}</span>
  </div>
);

const CompanyDetail = () => {
  const { companyId } = useParams();
  const navigate = useNavigate();

  const [company, setCompany] = useState(null);
  const [isCompanyInfoOpen, setCompanyInfoOpen] = useState(true);
  const [isAttachmentsOpen, setAttachmentsOpen] = useState(true);

  const [activities, setActivities] = useState([]);
  const [activeTab, setActiveTab] = useState("Activity");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const fetchCompany = async () => {
      try {
        const res = await fetch(
          `${process.env.REACT_APP_API_URL}/api/companies/${companyId}`
        );
        const data = await res.json();
        console.log("Fetched company:", data);
        setCompany(data);
      } catch (err) {
        console.error("Error loading company:", err);
      }
    };

    fetchCompany();
  }, [companyId]);

  const copyToClipboard = (text) => {
    if (!text) return;
    navigator.clipboard.writeText(text).then(() => {
      console.log("Copied to clipboard:", text);
    });
  };

  const handleEdit = () => {
    const target = document.getElementById("createCompany");
    if (target) {
      const offcanvas = new bootstrap.Offcanvas(target);
      offcanvas.show();
    } else {
      console.warn("createCompany element not found!");
    }
  };

  return (
    <div className="container-fluid company-detail bg-light">
      <div className="row">
        {/* Left Sidebar */}
        <div className="col-md-3 p-4 bg-white">
          <button
            onClick={() => navigate("/companies")}
            className="btn btn-link d-flex align-items-center text-black mb-3 text-decoration-none fw-bold"
          >
            <ChevronLeft size={18} className="me-2" />
            Companies
          </button>

          <div className="d-flex align-items-center mb-3">
            <div
              className="me-3 border rounded-3 d-flex justify-content-center align-items-center"
              style={{
                width: "50px",
                height: "50px",
                backgroundColor: "#e0e0e0",
                fontWeight: "bold",
                fontSize: "18px",
                color: "#555",
              }}
            />
            <div>
              <h5 className="fw-bold mb-0">{company?.name}</h5>
              <p className="text-muted small mb-0">{company?.industry}</p>
            </div>
          </div>

          <p className="text-muted small mb-4">
            {company?.domain}{" "}
            <button
              className="btn btn-link p-0"
              onClick={() => copyToClipboard(company?.domain)}
              title="Copy domain"
            >
              <Copy size={16} className="custom-icon  mb-1" />
            </button>
          </p>

          {/* ✅ Reusable Activities Buttons */}
          <ActivitiesButtons
            onAddActivity={(newItem) =>
              setActivities((prev) => [...prev, newItem])
            }
            moduleType="company"
            moduleId={companyId}
          />

          <hr />

          {/* Company Info */}
          <div className="mb-4">
            <div className="d-flex justify-content-between align-items-center mb-2">
              <button
                className="btn btn-link p-0 text-dark text-decoration-none fw-bold"
                onClick={() => setCompanyInfoOpen(!isCompanyInfoOpen)}
              >
                {isCompanyInfoOpen ? (
                  <ChevronDown size={16} className="me-1" />
                ) : (
                  <ChevronRight size={16} className="me-1" />
                )}
                About this Company
              </button>
              <button className="btn p-0" onClick={handleEdit}>
                <Edit size={16} className="custom-icon  mb-1" />
              </button>
            </div>

            {isCompanyInfoOpen && (
              <div className="company-info fw-semibold">
                <Info label="Company Domain Name" value={company?.domain} />
                <Info label="Company Name" value={company?.name} />
                <Info label="Industry" value={company?.industry} />
                <Info label="Phone Number" value={company?.phone} />
                <Info label="Company Owner" value={company?.owner} />
                <Info label="City" value={company?.city} />
                <Info label="Country/Region" value={company?.country} />
                <Info label="No of Employees" value={company?.employees} />
                <Info label="Annual Revenue" value={company?.revenue} />
                <Info label="Created Date" value={company?.createdDate} />
              </div>
            )}
          </div>
        </div>

        {/* Center Content */}
        <div className="col-md-6 p-4">
          <ActivitiesTabs
            activities={activities}
            setActivities={setActivities}
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            moduleType="company"
            moduleId={companyId}
          />
        </div>

        {/* Right Sidebar */}
        <div className="col-md-3 p-4">
          <div className="custom-box p-3 rounded mb-3 border-2">
            <strong className="custom-text">
              <Star className="custom-star me-2" />
              AI company Summary
            </strong>
            <p className="text-muted small mt-2">
              The ticket titled <strong>"{company?.name}"</strong>{" "}
              {activities.length > 0
                ? `has ${activities.length} activities including meetings, calls, and notes.`
                : "currently has no associated activities or transcripts."}
            </p>
          </div>

        {/* Attachments */}
         <AttachmentsSection modelType="Company" recordId={companyId} />

        </div>
      </div>
    </div>
  );
};

export default CompanyDetail;

import React from "react";
import { Row, Col } from "react-bootstrap";
import {
  PencilSquare,
  
  ArrowLeft,
} from "react-bootstrap-icons";
import { useNavigate } from "react-router-dom";
import ActivitiesButtons from "../common/ActivitiesButtons";
import { useState } from "react";
const LeadInfo = ({ lead }) => {
  const navigate = useNavigate();


const [activities, setActivities] = useState([]);
  const [activeTab, setActiveTab] = useState("Activity");
  

  return (
    <div className="bg-white  border-0 shadow-none m-0">
      {/* Top Title with Back Arrow */}
      <div className="d-flex align-items-center mb-3">
        <ArrowLeft
          size={18}
          className="me-2 text-muted"
          role="button"
          onClick={() => navigate("/leads")}
        />
        <h6 className="mb-0 fw-semibold text-muted">Leads</h6>
      </div>

      {/* Avatar & Info */}
      <Row className="align-items-center mb-4">
        <Col xs={3} className="text-center">
          <div
            style={{
              width: "40px",
              height: "40px",
              borderRadius: "8px",
              backgroundColor: "gray",
              display: "inline-block",
              marginBottom: "8px",
            }}
          />
        </Col>
        <Col xs={9}>
          <h5 className="mb-1">
            {lead.firstName} {lead.lastName}
          </h5>
          <p className="mb-1 text-muted">{lead.jobTitle}</p>
          <p className="mb-0">{lead.email}</p>
        </Col>
      </Row>

      {/* Action Icons */}
      {/* ✅ Reusable Activities Buttons */}
                <ActivitiesButtons
                  onAddActivity={(newItem) => setActivities((prev) => [...prev, newItem])}
                  activities={activities}
                  activeTab={activeTab}
                />
      
      {/* About Section */}
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h6 className="text-muted mb-0">About this lead</h6>
        <PencilSquare size={15} color="blueviolet" />
      </div>

      <Row className="mb-3">
        <Col xs={12} className="text-muted small">
          Email
        </Col>
        <Col xs={12}>{lead.email}</Col>
      </Row>
      <Row className="mb-3">
        <Col xs={12} className="text-muted small">
          First Name
        </Col>
        <Col xs={12}>{lead.firstName}</Col>
      </Row>
      <Row className="mb-3">
        <Col xs={12} className="text-muted small">
          Last Name
        </Col>
        <Col xs={12}>{lead.lastName}</Col>
      </Row>
      <Row className="mb-3">
        <Col xs={12} className="text-muted small">
          Phone number
        </Col>
        <Col xs={12}>{lead.phone}</Col>
      </Row>
      <Row className="mb-3">
        <Col xs={12} className="text-muted small">
          Lead Status
        </Col>
        <Col xs={12}>{lead.leadStatus || lead.status}</Col>
      </Row>
      <Row className="mb-3">
        <Col xs={12} className="text-muted small">
          Job Title
        </Col>
        <Col xs={12}>{lead.jobTitle}</Col>
      </Row>
      <Row>
        <Col xs={12} className="text-muted small">
          Created Date
        </Col>
        <Col xs={12}>{lead.createdDate}</Col>
      </Row>
    </div>
  );
};

export default LeadInfo;

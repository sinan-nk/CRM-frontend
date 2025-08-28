import React, { useState } from "react";
import { Card, Collapse } from "react-bootstrap";
import { ClipboardCheck } from "react-bootstrap-icons";

const LeadSummary = () => {
  const [open, setOpen] = useState(true);

  return (
    <div className="lead-summary-container bg-white">
      {/* AI Lead Summary Box */}
      <Card
        className="mb-4 p-3 rounded-4"
        style={{
          border: "2px solid blueviolet",
          backgroundColor: "#f9f5ff",
        }}
      >
        <div className="d-flex align-items-start mb-2">
          <ClipboardCheck size={20}  className="me-2 mt-1" />

          <h6 className="mb-0" style={{  fontWeight: 600 }}>
            AI Lead Summary
          </h6>
        </div>
        <p className="mb-0 text-dark small lh-sm">
          There are no activities associated with this lead and further details
          are needed to provide a comprehensive summary.
        </p>
      </Card>

      {/* Attachments */}
      <div>
        <div
          onClick={() => setOpen(!open)}
          className="d-flex justify-content-between align-items-center mb-2"
          style={{ cursor: "pointer" }}
        >
          <h6 className="fw-semibold mb-0 text-dark">Attachments</h6>
          <span className="text-primary fw-medium small">+ Add</span>
        </div>
        <Collapse in={open}>
          <p className="text-muted small">
            See the files attached to your activities or uploaded to this
            record.
          </p>
        </Collapse>
      </div>
    </div>
  );
};

export default LeadSummary;

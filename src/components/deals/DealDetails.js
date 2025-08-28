import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaArrowLeft,
  FaPen,
  FaChevronDown,
  FaChevronRight,
  FaStar,
  FaPlus,
} from "react-icons/fa";
import ActivitiesButtons from "../common/ActivitiesButtons";
import ActivitiesTabs from "../common/ActivitiesTabs";

const DealDetails = ({ deal, onBack }) => {
  const navigate = useNavigate();
  const handleBack = () => (onBack ? onBack() : navigate("/deals"));

  const [isAboutOpen, setIsAboutOpen] = useState(true);
  const [isAttachmentOpen, setIsAttachmentOpen] = useState(true);

  // ✅ Reuse activities logic
  const [activities, setActivities] = useState([]);
  const [activeTab, setActiveTab] = useState("Activity");
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <div className="p-4 bg-white rounded shadow-sm">
      <div className="row">
        {/* Left Panel */}
        <div className="col-md-3 border-end">
          <button
            className="btn btn-link text-decoration-none text-secondary fw-semibold mb-3 p-0"
            onClick={handleBack}>
            <FaArrowLeft className="me-2" />
            Deals
          </button>

          <h5>{deal?.name}</h5>
          <div className="text-muted small mb-3">
            Amount: <strong>{deal?.amount}</strong>
            <br />
            Stage: <strong>{deal?.stage}</strong>
          </div>

          {/* ✅ Reusable activities buttons */}
          <ActivitiesButtons
            onAddActivity={(newItem) =>
              setActivities((prev) => [...prev, newItem])
            }
            activities={activities}
            activeTab={activeTab}
          />

          <hr />
          {/* About Deal */}
          <div>
            <div className="d-flex justify-content-between align-items-center mb-2">
              <div
                onClick={() => setIsAboutOpen(!isAboutOpen)}
                style={{ cursor: "pointer" }}>
                {isAboutOpen ? (
                  <FaChevronDown className="me-2" />
                ) : (
                  <FaChevronRight className="me-2" />
                )}
                <span className="fw-medium">About this Deal</span>
              </div>
              <FaPen className="text-primary" />
            </div>

            {isAboutOpen && (
              <div className="small">
                <div className="mb-2">
                  <div className="text-muted">Deal Owner</div>
                  <div>{deal?.owner}</div>
                </div>
                <div className="mb-2">
                  <div className="text-muted">Priority</div>
                  <div>{deal?.priority}</div>
                </div>
                <div className="mb-2">
                  <div className="text-muted">Created Date</div>
                  <div>{deal?.created}</div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Middle Panel */}
        <div className="col-md-6 border-end">
          <ActivitiesTabs
            activities={activities}
            setActivities={setActivities}
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
          />
        </div>

        {/* Right Panel */}
        <div className="col-md-3">
          <div className="bg-light p-3 rounded mb-3 mt-3 mt-md-0">
            <strong>
              <FaStar className="text-primary me-2" />
              AI Deal Summary
            </strong>
            <p className="text-muted small mt-2">
              There are no activities associated with this deal. Further details
              are needed to provide a comprehensive summary.
            </p>
          </div>

          <div>
            <div className="d-flex align-items-center">
              <div
                onClick={() => setIsAttachmentOpen(!isAttachmentOpen)}
                style={{ cursor: "pointer" }}>
                {isAttachmentOpen ? (
                  <FaChevronDown className="me-2 small" />
                ) : (
                  <FaChevronRight className="me-2 small" />
                )}
                <strong>Attachments</strong>
              </div>
              <span
                className="ms-auto text-primary"
                style={{ cursor: "pointer" }}>
                <FaPlus className="me-1" /> Add
              </span>
            </div>
            {isAttachmentOpen && (
              <p className="text-muted small mt-2">
                See the files attached to your activities or uploaded to this
                record.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DealDetails;

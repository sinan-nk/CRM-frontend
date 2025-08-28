import React, { useState, useEffect } from "react";
import { Search } from "lucide-react";
import axios from "axios";
import CreateNote from "../Tab/note/CreateNote";
import EmailModal from "../Tab/Email/EmailModal";
import CallModal from "../Tab/calls/CallModal";
import MeetingModal from "../Tab/meetings/MeetingModal";
import TaskModal from "../Tab/task/TaskModal";
import "../../styles/companie-Style/CompanyDetail.css";

const tabs = ["Activity", "Notes", "Emails", "Calls", "Tasks", "Meetings"];

const formatTimestamp = (timestamp) => {
  const date = new Date(timestamp);
  return {
    date: date.toLocaleDateString(),
    time: date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
  };
};

const ActivitiesTabs = ({
  activities,
  setActivities,
  activeTab,
  setActiveTab,
  searchTerm,
  setSearchTerm,
  moduleType,
  moduleId,
}) => {
  const [showNote, setShowNote] = useState(false);
  const [showEmail, setShowEmail] = useState(false);
  const [showCall, setShowCall] = useState(false);
  const [showMeeting, setShowMeeting] = useState(false);
  const [showTask, setShowTask] = useState(false);

  const now = new Date();

  // ✅ Fetch activities when tab changes
  useEffect(() => {
    const fetchActivities = async () => {
      try {
        let url = `${process.env.REACT_APP_API_URL}/api/activities`;
        const params = new URLSearchParams();

        // Add type if not "Activity"
        if (activeTab !== "Activity") {
          params.append("type", activeTab.toLowerCase().slice(0, -1)); // calls -> call, tasks -> task
        }

        // Add moduleType & moduleId
        if (moduleType) params.append("moduleType", moduleType);
        if (moduleId) params.append("moduleId", moduleId);

        if (params.toString()) {
          url += `?${params.toString()}`;
        }

        const { data } = await axios.get(url);
        setActivities(data);
      } catch (error) {
        console.error("Error fetching activities:", error);
      }
    };

    fetchActivities();
  }, [activeTab, moduleType, moduleId, setActivities]);

  // ✅ Save new activity (POST request)
  const saveActivity = async (activity) => {
    try {
      const { data } = await axios.post(
        `${process.env.REACT_APP_API_URL}/api/activities`,
        activity
      );
      setActivities((prev) => [...prev, data]); // update local state
    } catch (error) {
      console.error("Error saving activity:", error);
    }
  };

  const getGroupedActivities = (allActivities) => {
    const past = [];
    const current = [];
    const upcoming = [];

    allActivities.forEach((activity) => {
      const activityDate = new Date(activity.timestamp);
      const isCurrent =
        now - activityDate < 24 * 60 * 60 * 1000 && now - activityDate >= 0;

      if (isCurrent) {
        current.push(activity);
      } else if (activityDate < now) {
        past.push(activity);
      } else {
        upcoming.push(activity);
      }
    });

    upcoming.sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));
    past.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    current.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

    return { past, current, upcoming };
  };

  const filteredActivities = activities
    .filter(
      (activity) =>
        activity.moduleType === moduleType && activity.moduleId === moduleId
    )
    .filter(
      (activity) =>
        activity.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        activity.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        activity.note?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        activity.subject?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        activity.to?.toLowerCase().includes(searchTerm.toLowerCase())
    );

  const renderActivityCard = (activity, i) => {
    const { date, time } = activity.timestamp
      ? formatTimestamp(activity.timestamp)
      : { date: activity.date, time: activity.time };

    return (
      <div key={i} className="activity-card p-3 mb-3 border rounded">
        <div className="d-flex justify-content-between">
          <div>
            <div className="d-flex align-items-center gap-2">
              <strong>
                {activity.type === "emails"
                  ? `Email: ${activity.subject || "No subject"}`
                  : activity.title || activity.subject || activity.name}
              </strong>
              {activeTab === "Activity" && (
                <span className="badge bg-secondary text-uppercase">
                  {activity.type}
                </span>
              )}
            </div>
            <p className="text-muted small mb-0">
              {activity.type === "emails"
                ? `To: ${activity.to || "No recipient"}`
                : activity.description || activity.note}
            </p>
            {activity.type === "emails" && activity.body && (
              <div className="mt-2 small">
                {activity.body.substring(0, 100)}...
              </div>
            )}
          </div>
          <div className="text-end">
            <small className="text-muted d-block">{date}</small>
            <small className="text-muted">{time}</small>
          </div>
        </div>
      </div>
    );
  };

  const renderActivityGroup = (title, activities) => {
    if (activities.length === 0) return null;
    return (
      <>
        <h6 className="fw-bold mt-4">{title}</h6>
        {activities.map(renderActivityCard)}
      </>
    );
  };

  const renderTabContent = () => {
    if (activeTab === "Activity") {
      const { past, current, upcoming } =
        getGroupedActivities(filteredActivities);

      const noActivitiesMessage = searchTerm
        ? "No matching activities found"
        : "No activities available";

      if (past.length === 0 && current.length === 0 && upcoming.length === 0) {
        return (
          <div className="text-muted text-center py-5">
            {noActivitiesMessage}
          </div>
        );
      }

      return (
        <>
          {renderActivityGroup("Upcoming Activities", upcoming)}
          {renderActivityGroup("Current Activities", current)}
          {renderActivityGroup("Past Activities", past)}
        </>
      );
    }

    return (
      <>
        {filteredActivities.length === 0 ? (
          <div className="text-muted text-center py-5">
            {searchTerm
              ? `No matching ${activeTab.toLowerCase()} found`
              : `No ${activeTab.toLowerCase()} available`}
          </div>
        ) : (
          filteredActivities.map(renderActivityCard)
        )}
      </>
    );
  };

  const handleActionClick = (label) => {
    switch (label.toLowerCase()) {
      case "notes":
        setShowNote(true);
        break;
      case "emails":
        setShowEmail(true);
        break;
      case "calls":
        setShowCall(true);
        break;
      case "tasks":
        setShowTask(true);
        break;
      case "meetings":
        setShowMeeting(true);
        break;
      default:
        console.log(`No action defined for ${label}`);
    }
  };

  return (
    <div>
      {/* Search Input */}
      {/* <div className="position-relative mb-4">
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
      </div> */}

      {/* Tabs */}
      <ul className="custom-icon nav nav-underline mb-3 border-bottom">
        {tabs.map((tab) => (
          <li className="nav-item bold" key={tab}>
            <button
              className={`nav-link px-2 ${
                activeTab === tab
                  ? "active fw-semibold text-dark border-bottom border-primary border-3 rounded-top"
                  : "text-dark"
              }`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          </li>
        ))}
      </ul>

      <div className="d-flex justify-content-between align-items-center mb-3">
        <strong>{activeTab}</strong>
        {activeTab !== "Activity" && (
          <button
            className="btn btn-primary"
            onClick={() => handleActionClick(activeTab)}
          >
            Create {activeTab}
          </button>
        )}
      </div>

      {renderTabContent()}

      {/* Modals with API save */}
      <CreateNote
        show={showNote}
        handleClose={() => setShowNote(false)}
        moduleType={moduleType}
        moduleId={moduleId}
        onSave={(data) =>
          saveActivity({
            type: "note",
            note: data.note,
            moduleType,
            moduleId,
            timestamp: new Date(),
          })
        }
      />

      <EmailModal
        show={showEmail}
        handleClose={() => setShowEmail(false)}
        onSave={(data) =>
          saveActivity({
            type: "email",
            subject: data.subject,
            to: data.recipients,
            body: data.body,
            attachments: data.attachments,
            moduleType,
            moduleId,
            timestamp: new Date(),
          })
        }
      />

      <CallModal
        show={showCall}
        handleClose={() => setShowCall(false)}
        onSave={(data) =>
          saveActivity({
            type: "call",
            connected: data.connected,
            outcome: data.outcome,
            date: data.date,
            time: data.time,
            note: data.note,
            moduleType,
            moduleId,
            timestamp: new Date(),
          })
        }
      />

      <MeetingModal
        show={showMeeting}
        handleClose={() => setShowMeeting(false)}
        onSave={(data) =>
          saveActivity({
            type: "meeting",
            title: data.title,
            date: data.date,
            startTime: data.startTime,
            endTime: data.endTime,
            attendees: data.attendees,
            location: data.location,
            reminder: data.reminder,
            note: data.note,
            moduleType,
            moduleId,
            timestamp: new Date(),
          })
        }
      />

      <TaskModal
        show={showTask}
        handleClose={() => setShowTask(false)}
        onSave={(data) =>
          saveActivity({
            type: "task",
            name: data.name,
            dueDate: data.dueDate,
            time: data.time,
            taskType: data.type,
            priority: data.priority,
            assignedTo: data.assignedTo,
            note: data.note,
            moduleType,
            moduleId,
            timestamp: new Date(),
          })
        }
      />
    </div>
  );
};

export default ActivitiesTabs;

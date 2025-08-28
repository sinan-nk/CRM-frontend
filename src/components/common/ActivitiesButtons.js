import React, { useState } from "react";
import { Edit, Mail, Phone, CheckSquare, Calendar } from "lucide-react";
import axios from "axios";
import CreateNote from "../Tab/note/CreateNote";
import EmailModal from "../Tab/Email/EmailModal";
import CallModal from "../Tab/calls/CallModal";
import TaskModal from "../Tab/task/TaskModal";
import MeetingModal from "../Tab/meetings/MeetingModal";
import "../../styles/companie-Style/CompanyDetail.css";

export default function ActivitiesButtons({
  onAddActivity,
  moduleType,
  moduleId,
}) {
  const [showNote, setShowNote] = useState(false);
  const [showEmail, setShowEmail] = useState(false);
  const [showCall, setShowCall] = useState(false);
  const [showMeeting, setShowMeeting] = useState(false);
  const [showTask, setShowTask] = useState(false);

  const actionButtons = [
    { icon: Edit, label: "Notes" },
    { icon: Mail, label: "Emails" },
    { icon: Phone, label: "Calls" },
    { icon: CheckSquare, label: "Tasks" },
    { icon: Calendar, label: "Meetings" },
  ];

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

  // ✅ Helper function for posting activity to API
  const saveActivityToAPI = async (activity) => {
    const payload = {
      ...activity,
      moduleType,
      moduleId,
      timestamp: new Date(),
    };
    try {
      const { data } = await axios.post(
        `${process.env.REACT_APP_API_URL}/api/activities`,
        payload
      );
      onAddActivity(data); // <- this data MUST contain moduleType and moduleId
    } catch (error) {
      console.error("Error saving activity:", error);
    }
  };

  return (
    <div className="actionbutton d-flex flex-wrap gap-4 mb-3 ps-3 rounded py-2 bg-light">
      {/* Action Buttons */}
      {actionButtons.map((btn, idx) => (
        <div key={idx} className="d-flex flex-column align-items-center">
          <button
            className="btn btn-light border text-center px-2 py-2 d-flex flex-column align-items-center small bg-white"
            onClick={() => handleActionClick(btn.label)}
          >
            <btn.icon size={18} className="custom-icon mb-1" />
          </button>
          <span className="small mt-1">{btn.label}</span>
        </div>
      ))}

      {/* Modals with API save */}
      <CreateNote
        show={showNote}
        handleClose={() => setShowNote(false)}
        moduleType={moduleType}
        moduleId={moduleId}
        onSave={(noteData) => {
          saveActivityToAPI({
            ...noteData,
            type: "note",
            moduleType,
            moduleId,
            timestamp: new Date(),
          });
          setShowNote(false);
        }}
      />

      <EmailModal
        show={showEmail}
        handleClose={() => setShowEmail(false)}
        onSave={(emailData) => {
          saveActivityToAPI({
            ...emailData,
            type: "email",
            moduleType,
            moduleId,
            timestamp: new Date(),
          });
          setShowEmail(false);
        }}
      />

      <CallModal
        show={showCall}
        handleClose={() => setShowCall(false)}
        onSave={(callData) => {
          saveActivityToAPI({
            ...callData,
            type: "call",
            moduleType,
            moduleId,
            timestamp: new Date(),
          });
          setShowCall(false);
        }}
      />

      <MeetingModal
        show={showMeeting}
        handleClose={() => setShowMeeting(false)}
        onSave={(meetingData) => {
          saveActivityToAPI({
            ...meetingData,
            type: "meeting",
            moduleType,
            moduleId,
            timestamp: new Date(),
          });
          setShowMeeting(false);
        }}
      />

      <TaskModal
        show={showTask}
        handleClose={() => setShowTask(false)}
        onSave={(taskData) => {
          saveActivityToAPI({
            ...taskData,
            type: "task",
            moduleType,
            moduleId,
            timestamp: new Date(),
          });
          setShowTask(false);
        }}
      />
    </div>
  );
}

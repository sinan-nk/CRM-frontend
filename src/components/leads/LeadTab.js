import React, { useEffect, useState } from "react";
import { Row, Col, Form, Button, Nav, InputGroup, Card } from "react-bootstrap";
import { Search } from "react-bootstrap-icons";
import { useParams } from "react-router-dom";
import leadData from "../../data/LeadsData";

import ActivitiesTabs from "../common/ActivitiesTabs";
const LeadTab = ({ lead, onConvert }) => {
  const { id } = useParams(); // Get lead ID from URL
  const [activities, setActivities] = useState([]);
  const [activeTab, setActiveTab] = useState("Activity");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const lead = leadData.find((l) => String(l.id) === id);
    if (lead && lead.activities) {
      setActivities(lead.activities);
    }
  }, [id]);

  const renderActivityCards = (section) => {
    const sectionActivities = activities.filter(
      (act) => act.section === section
    );
    return sectionActivities.map((act, idx) => (
      <Card key={idx} className="mb-3 border shadow-sm rounded-3">
        <Card.Body className="px-4 py-3 d-flex justify-content-between">
          <div>
            <h6 className="mb-1 fw-semibold">{act.title}</h6>
            <p className="text-primary mb-1">{act.label}</p>
          </div>
          <div className="text-end">
            {act.overdue ? (
              <p
                className="text-danger fw-semibold mb-0"
                style={{ fontSize: "13px" }}
              >
                Overdue
              </p>
            ) : (
              <p className="text-muted mb-0" style={{ fontSize: "13px" }}>
                {act.date}
              </p>
            )}
          </div>
        </Card.Body>
      </Card>
    ));
  };

  return (
  
    <div className="bg-white  rounded p-4 mb-3">
      <Row className="align-items-center mb-3">
        <Col md={9}>
          <InputGroup>
            <InputGroup.Text className="bg-white border-end-0">
              <Search />
            </InputGroup.Text>
            <Form.Control
              type="text"
              placeholder="Search activities"
              className="border-start-0"
              style={{ height: "40px" }}
            />
          </InputGroup>
        </Col>
        <Col md={3} className="text-end">
          <Button
            style={{ backgroundColor: "#7c3aed", borderColor: "#7c3aed" }}
             onClick={onConvert}
          >
            Convert
          </Button>
        </Col>
      </Row>
         
      <Row>
  <Col md={12} className="p-4">
    <ActivitiesTabs
      activities={activities}
      setActivities={setActivities}
      activeTab={activeTab}
      setActiveTab={setActiveTab}
      searchTerm={searchTerm}
      setSearchTerm={setSearchTerm}
    />
  </Col>
</Row>

    </div>
   
  );
};

export default LeadTab;


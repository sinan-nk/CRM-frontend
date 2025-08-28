import React from "react";
import { Container, Row, Col } from "react-bootstrap";

import LeadInfo from "../../components/leads/LeadInfo";
import LeadTab from "../../components/leads/LeadTab";
import CreateDeal from "../../components/deals/create";
import Offcanvas from "react-bootstrap/Offcanvas";
import LeadSummary from "../../components/leads/LeadSummary";
import { useParams } from "react-router-dom";
import LeadStatus from "../../constants/leadStatus";

import "../../styles/Leadstyles/Leadpage.css"; // Make sure to import the CSS

import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";


const LeadView = () => {
  const { id } = useParams();
  const [lead, setLead] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showDeal, setShowDeal] = useState(false);

  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/leads/${id}`)
      .then((res) => {
        setLead(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching lead:", err);
        setLoading(false);
      });
  }, [id]);

  const handleConvert = async () => {
    try {
      await axios.patch(`http://localhost:5000/api/leads/${id}`, {
  leadStatus: LeadStatus.QUALIFIED,
});

setLead((prev) =>
  prev ? { ...prev, leadStatus: LeadStatus.QUALIFIED } : prev
);
      setShowDeal(true);
    } catch (err) {
      toast.error("Failed to fetch lead details.");
      console.error(err);
    }
  }

  const handleDealCreated = () => {
    toast.success("Deal created and lead removed successfully.");
    setShowDeal(false);
  };

  if (loading) return <p>Loading...</p>;
  if (!lead) return <p>Lead not found</p>;

  return (
    <Container fluid className="p-4">
      <div className="bg-white rounded shadow-sm p-4">
        <Row className="g-0">
          <Col md={3}>
            <LeadInfo lead={lead} />
          </Col>
          <Col md={6}>
            <LeadTab lead={lead} onConvert={handleConvert} />
          </Col>
          <Col md={3}>
            <LeadSummary lead={lead} />
          </Col>
        </Row>
      </div>

      {/* Offcanvas Deal Form */}
      <Offcanvas
        show={showDeal}
        onHide={() => setShowDeal(false)}
        placement="end"
      >
        <Offcanvas.Header closeButton>
          <Offcanvas.Title>Create Deal</Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body>
          {lead && (
            <CreateDeal
              lead={lead}
              isOpen={showDeal}
              onClose={() => setShowDeal(false)}
              onDealCreated={handleDealCreated}
            />
          )}
        </Offcanvas.Body>
      </Offcanvas>
    </Container>
  );
};
    
export default LeadView;

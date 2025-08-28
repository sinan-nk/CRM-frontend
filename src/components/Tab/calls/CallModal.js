import React, { useState, useEffect, useRef } from "react";
import { Button, Form, Row, Col, Offcanvas } from "react-bootstrap";
import { BsCardImage } from "react-icons/bs";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const CallModal = ({ show, handleClose, onSave,moduleType,moduleId,}) => {
  const [formData, setFormData] = useState({
    name: "",
    outcome: "",
    date: "",
    time: "",
    note: "",
  });

  const editorRef = useRef(null);

  // reset form when modal opens
  useEffect(() => {
    if (show && editorRef.current) {
      editorRef.current.innerHTML = "";
      setFormData({ name: "", outcome: "", date: "", time: "", note: "" });
    }
  }, [show]);

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = () => {
    const { name, outcome, date, time, note } = formData;

    if (!name || !outcome || !date || !time || !note) {
      toast.error("Please fill all required fields.");
      return;
    }

    const newCall = {
      connected: name,
      outcome,
      date,
      time,
      note,
    };

    if (onSave) {
      onSave(newCall,moduleType, 
        moduleId, );
      toast.success("Call details saved successfully!");
    }

    handleClose();
  };

  // text editor commands
  const handleCommand = (command) => {
    if (!editorRef.current) return;
    document.execCommand(command, false, null);
    handleChange("note", editorRef.current.innerHTML);
  };

  const handleAlignment = (alignment) => {
    if (!editorRef.current) return;
    const cmd = {
      Left: "justifyLeft",
      Center: "justifyCenter",
      Right: "justifyRight",
    }[alignment];

    if (cmd) {
      document.execCommand(cmd, false, null);
      handleChange("note", editorRef.current.innerHTML);
    }
  };

  const insertImage = () => {
    if (!editorRef.current) return;
    const url = prompt("Enter image URL:");
    if (url) {
      document.execCommand("insertImage", false, url);
      handleChange("note", editorRef.current.innerHTML);
    }
  };

  return (
    <Offcanvas show={show} onHide={handleClose} placement="end">
      <Offcanvas.Header closeButton>
        <Offcanvas.Title>Log Call</Offcanvas.Title>
      </Offcanvas.Header>

      <Offcanvas.Body style={{ fontSize: "13px" }}>
        <Form>
          <Form.Group className="mb-3">
            <Form.Label>
              Connected <span className="text-danger">*</span>
            </Form.Label>
            <Form.Control
              placeholder="Enter"
              value={formData.name}
              onChange={(e) => handleChange("name", e.target.value)}
              size="sm"
              style={{ fontSize: "13px" }}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>
              Call Outcome <span className="text-danger">*</span>
            </Form.Label>
            <Form.Select
              value={formData.outcome}
              onChange={(e) => handleChange("outcome", e.target.value)}
              size="sm"
            >
              <option value="">Choose</option>
              <option value="Connected">Connected</option>
              <option value="No Answer">No Answer</option>
              <option value="Voicemail">Voicemail</option>
            </Form.Select>
          </Form.Group>

          <Row>
            <Col>
              <Form.Group className="mb-3">
                <Form.Label>
                  Date <span className="text-danger">*</span>
                </Form.Label>
                <Form.Control
                  type="date"
                  value={formData.date}
                  onChange={(e) => handleChange("date", e.target.value)}
                  size="sm"
                />
              </Form.Group>
            </Col>
            <Col>
              <Form.Group className="mb-3">
                <Form.Label>
                  Time <span className="text-danger">*</span>
                </Form.Label>
                <Form.Control
                  type="time"
                  value={formData.time}
                  onChange={(e) => handleChange("time", e.target.value)}
                  size="sm"
                />
              </Form.Group>
            </Col>
          </Row>

          {/* Notes Editor */}
          <Form.Group className="mb-3">
            <Form.Label>
              Note <span className="text-danger">*</span>
            </Form.Label>

            {/* Toolbar */}
            <div
              className="border border-bottom-0 rounded-top px-2 py-1 bg-light d-flex align-items-center gap-1"
              style={{ flexWrap: "wrap" }}
            >
              <Form.Select
                className="border-0 form-select-sm"
                style={{ width: "120px" }}
              >
                <option>Normal text</option>
                <option>Heading</option>
              </Form.Select>

              <Button
                variant="light"
                size="sm"
                className="p-1"
                onClick={() => handleCommand("bold")}
              >
                <strong>B</strong>
              </Button>
              <Button
                variant="light"
                size="sm"
                className="p-1"
                onClick={() => handleCommand("italic")}
              >
                <em>I</em>
              </Button>
              <Button
                variant="light"
                size="sm"
                className="p-1"
                onClick={() => handleCommand("underline")}
              >
                <u>U</u>
              </Button>
              <Button
                variant="light"
                size="sm"
                className="p-1"
                onClick={() => handleAlignment("Left")}
              >
                ⇤
              </Button>
              <Button
                variant="light"
                size="sm"
                className="p-1"
                onClick={() => handleAlignment("Center")}
              >
                ≡
              </Button>
              <Button
                variant="light"
                size="sm"
                className="p-1"
                onClick={() => handleAlignment("Right")}
              >
                ⇥
              </Button>
              <Button
                variant="light"
                size="sm"
                className="p-1"
                onClick={insertImage}
                title="Insert Image"
              >
                <BsCardImage size={14} />
              </Button>
            </div>

            <div
              ref={editorRef}
              contentEditable
              className="form-control border-top-0 rounded-top-0"
              style={{
                minHeight: "150px",
                overflowY: "auto",
                fontSize: "13px",
              }}
              onInput={(e) => handleChange("note", e.currentTarget.innerHTML)}
            />
          </Form.Group>
        </Form>

        <div className="d-flex gap-2 mt-3">
          <Button
            variant="outline-secondary"
            onClick={handleClose}
            style={{ flex: 1 }}
          >
            Cancel
          </Button>
          <Button variant="primary" style={{ flex: 1 }} onClick={handleSubmit}>
            Save
          </Button>
        </div>
      </Offcanvas.Body>
    </Offcanvas>
  );
};

export default CallModal;

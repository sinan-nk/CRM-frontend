  import React, { useState, useRef } from "react";
  import { Button, Form, Row, Col, Offcanvas } from "react-bootstrap";
  import { BsCardImage } from "react-icons/bs";
  import { toast } from 'react-toastify'; 

  const TaskModal = ({ show, handleClose, onSave, assignees = ["choose", "sanju"],moduleType,moduleId, }) => {
    const [formData, setFormData] = useState({
      name: "",
      dueDate: "",
      time: "",
      type: "",
      priority: "",
      assignedTo: assignees[2] || "",
      note: "",
    });

    const editorRef = useRef();

    const handleChange = (field, value) => {
      setFormData((prev) => ({ ...prev, [field]: value }));
    };

    const handleCommand = (command) => {
      document.execCommand(command, false, null);
      handleChange("note", editorRef.current.innerHTML);
    };

    const handleAlignment = (alignment) => {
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
      const url = prompt("Enter image URL:");
      if (url) {
        document.execCommand("insertImage", false, url);
        handleChange("note", editorRef.current.innerHTML);
      }
    };

   const handleSave = () => {
  const { name, dueDate, time, type, priority, assignedTo, note } = formData;

  if (!name || !dueDate || !time || !type || !priority || !assignedTo || !note) {
    toast.error("Please fill all required fields.");
    return;
  }

  onSave(formData, moduleType, moduleId);
  toast.success("Task saved successfully!");
  handleClose();
};
    return (
      <Offcanvas show={show} onHide={handleClose} placement="end" backdrop={true}>
        <Offcanvas.Header closeButton>
          <Offcanvas.Title>Create Task</Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>
                Task Name <span className="text-danger">*</span>
              </Form.Label>
              <Form.Control
                placeholder="Enter"
                value={formData.name}
                onChange={(e) => handleChange("name", e.target.value)}
                size="sm"
                style={{ fontSize: "13px" }}
              />
            </Form.Group>

            <Row className="mb-3">
              <Col>
                <Form.Label>
                  Due Date <span className="text-danger">*</span>
                </Form.Label>
                <Form.Control
                  type="date"
                  value={formData.dueDate}
                  onChange={(e) => handleChange("dueDate", e.target.value)}
                />
              </Col>
              <Col>
                <Form.Label>
                  Time <span className="text-danger">*</span>
                </Form.Label>
                <Form.Control
                  type="time"
                  value={formData.time}
                  onChange={(e) => handleChange("time", e.target.value)}
                />
              </Col>
            </Row>

            <Row className="mb-3">
              <Col>
                <Form.Label>
                  Task Type <span className="text-danger">*</span>
                </Form.Label>
                <Form.Select
                  value={formData.type}
                  onChange={(e) => handleChange("type", e.target.value)}
                >
                  <option value="">Choose</option>
                  <option value="To-Do">To-Do</option>
                  <option value="Call">Call</option>
                </Form.Select>
              </Col>
              <Col>
                <Form.Label>
                  Priority <span className="text-danger">*</span>
                </Form.Label>
                <Form.Select
                  value={formData.priority}
                  onChange={(e) => handleChange("priority", e.target.value)}
                >
                  <option value="">Choose</option>
                  <option value="High">High</option>
                  <option value="Medium">Medium</option>
                  <option value="Low">Low</option>
                </Form.Select>
              </Col>
            </Row>

            <Form.Group className="mb-3">
              <Form.Label>
                Assigned to <span className="text-danger">*</span>
              </Form.Label>
              <Form.Select
                value={formData.assignedTo}
                onChange={(e) => handleChange("assignedTo", e.target.value)}
              >
                {assignees.map((a, i) => (
                  <option key={i} value={a}>
                    {a}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>

            {/* Note Section */}
            <Form.Group className="mb-3">
              <Form.Label>
                Note <span className="text-danger">*</span>
              </Form.Label>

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

            <div className="d-flex gap-2 mt-4">
              <Button
                variant="outline-secondary"
                onClick={handleClose}
                style={{ flex: 1 }}
              >
                Cancel
              </Button>
              <Button
                variant="primary"
                onClick={handleSave}
                style={{ flex: 1 }}
              >
                Save
              </Button>
            </div>
          </Form>
        </Offcanvas.Body>
      </Offcanvas>
    );
  };

  export default TaskModal;

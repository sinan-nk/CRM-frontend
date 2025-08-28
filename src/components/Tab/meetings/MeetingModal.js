import React, { useRef } from 'react';
import { Offcanvas, Button, Form, Row, Col } from 'react-bootstrap';
import { BsCardImage } from 'react-icons/bs';

const MeetingModal = ({ show, handleClose,onSave,moduleType,moduleId }) => {
  const editorRef = useRef(null);

  const handleCommand = (command) => {
    document.execCommand(command, false, null);
  };

  const handleAlignment = (align) => {
    const cmd = {
      Left: 'justifyLeft',
      Center: 'justifyCenter',
      Right: 'justifyRight',
    }[align];

    if (cmd) {
      document.execCommand(cmd, false, null);
    }
  };

  const insertImage = () => {
    const url = prompt("Enter image URL");
    if (url) {
      document.execCommand("insertImage", false, url);
    }
  };

  const handleSave = (e) => {
  e.preventDefault();

  const title = e.target.title.value;
  const date = e.target.date.value;
  const startTime = e.target.startTime.value;
  const endTime = e.target.endTime.value;
  const attendees = e.target.attendees.value;
  const location = e.target.location.value;
  const reminder = e.target.reminder.value;
  const note = editorRef.current.innerHTML;

  const meetingData = {
    title,
    date,
    startTime,
    endTime,
    attendees,
    location,
    reminder,
    note,
  };

  if (onSave) {
    onSave(meetingData,moduleType,moduleId); 
  }

  handleClose();
};


  return (
    <Offcanvas show={show} onHide={handleClose} placement="end" backdrop="static">
      <Offcanvas.Header closeButton>
        <Offcanvas.Title>Schedule Meeting</Offcanvas.Title>
      </Offcanvas.Header>

      <Offcanvas.Body style={{ fontSize: '13px' }}>
        <Form onSubmit={handleSave}>
          <Form.Group className="mb-3">
            <Form.Label>Title <span className="text-danger">*</span></Form.Label>
   <Form.Control type="text" name="title" required />
          </Form.Group>

          <Row className="mb-3">
            <Col>
              <Form.Label>Start Date <span className="text-danger">*</span></Form.Label>
              <Form.Control type="date" name="date" required />
            </Col>
          </Row>

          <Row className="mb-3">
            <Col>
              <Form.Label>Start Time <span className="text-danger">*</span></Form.Label>
             <Form.Control type="time" name="startTime" required />
            </Col>
            <Col>
              <Form.Label>End Time <span className="text-danger">*</span></Form.Label>
              <Form.Control type="time" name="endTime" required />
            </Col>
          </Row>

          <Form.Group className="mb-3">
            <Form.Label>Attendees <span className="text-danger">*</span></Form.Label>
            <Form.Select name='attendees' required>
              <option>Choose</option>
              <option>2</option>
              <option>3</option>
            </Form.Select>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Location</Form.Label>
            <Form.Select name="location">
              <option>Choose</option>
              <option>Zoom</option>
              <option>Office</option>
            </Form.Select>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Reminder</Form.Label>
            <Form.Select name="reminder">
              <option>Choose</option>
              <option>10 min before</option>
              <option>1 hr before</option>
            </Form.Select>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Note <span className="text-danger">*</span></Form.Label>
            <div className="border border-bottom-0 rounded-top px-2 py-1 bg-light d-flex align-items-center gap-1 flex-wrap">
              <Form.Select className="border-0 form-select-sm" style={{ width: '120px' }}>
                <option>Normal text</option>
                <option>Heading</option>
              </Form.Select>
              <Button variant="light" size="sm" className="p-1" onClick={() => handleCommand('bold')}><strong>B</strong></Button>
              <Button variant="light" size="sm" className="p-1" onClick={() => handleCommand('italic')}><em>I</em></Button>
              <Button variant="light" size="sm" className="p-1" onClick={() => handleCommand('underline')}><u>U</u></Button>
              <Button variant="light" size="sm" className="p-1" onClick={() => handleAlignment('Left')}>⇤</Button>
              <Button variant="light" size="sm" className="p-1" onClick={() => handleAlignment('Center')}>≡</Button>
              <Button variant="light" size="sm" className="p-1" onClick={() => handleAlignment('Right')}>⇥</Button>
              <Button variant="light" size="sm" className="p-1" onClick={insertImage}><BsCardImage size={14} /></Button>
            </div>
            <div
              ref={editorRef}
              contentEditable
              className="form-control border-top-0 rounded-top-0"
              style={{ minHeight: '150px', overflowY: 'auto', fontSize: '13px' }}
            />
          </Form.Group>

          <div className="d-flex gap-2 mt-4">
            <Button variant="outline-secondary" onClick={handleClose} style={{ flex: 1 }}>Cancel</Button>
            <Button variant="primary" type="submit" style={{ flex: 1 }}>Save</Button>
          </div>
        </Form>
      </Offcanvas.Body>
    </Offcanvas>
  );
};

export default MeetingModal;

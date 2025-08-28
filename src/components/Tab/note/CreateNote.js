import React, { useState, useRef } from "react";
import { BsCardImage } from "react-icons/bs";
import { Offcanvas, Button, Form } from "react-bootstrap";
import { toast } from "react-toastify"; // ✅ npm install react-toastify
import "react-toastify/dist/ReactToastify.css";

const CreateNote = ({ show, handleClose, onSave, moduleType, moduleId }) => {
  const [formData, setFormData] = useState({ note: "" });
  const editorRef = useRef();



  const handleCommand = (command, value = null) => {
    document.execCommand(command, false, value);
    setFormData({ ...formData, note: editorRef.current.innerHTML });
  };

  const handleAlignment = (alignment) => {
    const cmd = {
      Left: "justifyLeft",
      Center: "justifyCenter",
      Right: "justifyRight",
    }[alignment];
    if (cmd) {
      document.execCommand(cmd, false, null);
      setFormData({ ...formData, note: editorRef.current.innerHTML });
    }
  };

  const insertImage = () => {
    const url = prompt("Enter image URL:");
    if (url && editorRef.current) {
      document.execCommand("insertImage", false, url);
      setFormData({ ...formData, note: editorRef.current.innerHTML });
    }
  };

  const handleSave = () => {
    const content = formData.note.trim();
    console.log(content);
    
    if (!content) {
      toast.error("Note content cannot be empty."); // ✅ replaced alert
      return;
    }

     if (onSave) {
      onSave({ 
        note: content, 
        moduleType, 
        moduleId, 
      });
      
      toast.success("Note saved successfully!"); // ✅ success toast
    }

    setFormData({ note: "" });
    
    editorRef.current.innerHTML = "";
    handleClose();
  };

  return (
    <>
      <Offcanvas show={show} onHide={handleClose} placement="end" backdrop="static">
        <Offcanvas.Header closeButton>
          <Offcanvas.Title>Create Note</Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>
                Note <span className="text-danger">*</span>
              </Form.Label>

              {/* Toolbar */}
              <div
                className="border border-bottom-0 rounded-top px-2 py-1 bg-light d-flex align-items-center gap-1"
                style={{ flexWrap: "wrap" }}
              >
                <Form.Select className="border-0 form-select-sm" style={{ width: "120px" }}>
                  <option>Normal text</option>
                  <option>Heading</option>
                </Form.Select>

                <Button variant="light" size="sm" className="p-1" onClick={() => handleCommand("bold")}>
                  <strong>B</strong>
                </Button>
                <Button variant="light" size="sm" className="p-1" onClick={() => handleCommand("italic")}>
                  <em>I</em>
                </Button>
                <Button variant="light" size="sm" className="p-1" onClick={() => handleCommand("underline")}>
                  <u>U</u>
                </Button>
                <Button variant="light" size="sm" className="p-1" onClick={() => handleAlignment("Left")}>
                  ⇤
                </Button>
                <Button variant="light" size="sm" className="p-1" onClick={() => handleAlignment("Center")}>
                  ≡
                </Button>
                <Button variant="light" size="sm" className="p-1" onClick={() => handleAlignment("Right")}>
                  ⇥
                </Button>
                <Button variant="light" size="sm" className="p-1" onClick={insertImage} title="Insert Image">
                  <BsCardImage size={14} />
                </Button>
              </div>

              {/* Editable area */}
              <div
                ref={editorRef}
                contentEditable
                className="form-control border-top-0 rounded-top-0"
                style={{ minHeight: "150px", overflowY: "auto", fontSize: "13px" }}
                onInput={(e) => setFormData({ ...formData, note: e.currentTarget.innerHTML })}
              />
            </Form.Group>

            <div className="d-flex mt-3 gap-2">
              <Button variant="outline-secondary" onClick={handleClose} style={{ flex: 1 }}>
                Cancel
              </Button>
              <Button variant="primary" onClick={handleSave} style={{ flex: 1 }}>
                Save
              </Button>
            </div>
          </Form>
        </Offcanvas.Body>
      </Offcanvas>  
    </>
  );
};

export default CreateNote;
